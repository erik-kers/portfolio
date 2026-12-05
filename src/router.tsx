import { createRootRoute, createRoute, createRouter, Link, redirect } from '@tanstack/react-router'
import App, { About, Projects, Resume } from './App'

const rootRoute = createRootRoute({
  component: App,
  notFoundComponent: () => (
    <p>Page not found. <Link to="/" className="underline">Back to About</Link></p>
  ),
})

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  beforeLoad: ({ location }) => {
    if (location.hash === 'resume') throw redirect({ to: '/resume', replace: true })
  },
  component: About,
})

const resumeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/resume',
  component: Resume,
})

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/projects',
  validateSearch: (search): { skill?: string } => (
    typeof search.skill === 'string' ? { skill: search.skill } : {}
  ),
  component: ProjectsPage,
})

function ProjectsPage() {
  const { skill } = projectsRoute.useSearch()
  return <Projects skill={skill} />
}
// Keep old About bookmarks working.
const descriptionRedirect = createRoute({
  getParentRoute: () => rootRoute,
  path: '/description',
  beforeLoad: () => {
    throw redirect({ to: '/', replace: true })
  },
})

export const router = createRouter({
  routeTree: rootRoute.addChildren([aboutRoute, resumeRoute, projectsRoute, descriptionRedirect]),
  scrollRestoration: true,
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
