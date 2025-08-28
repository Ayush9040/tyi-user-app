import BlogAnother from '../Views/Blog'
import BlogPage from '../Views/blog-page'
import BlogPageNew from '../Views/BlogPageNew'
import BlogAnotherNew from '../Views/Blog_new.jsx'


const blogRoutes = [
  {
    Component: BlogPageNew,
    path: '/',
    exact: true,
    id: 'statisSiteUnderBlogs',
    routePath: '/',
    name: 'Blogs',
  },
  {
    Component: BlogAnother,
    path: '/blog/:blogId',
    exact: true,
    id: 'statisSiteUnderBlog',
    routePath: '/blog/:blogId',
    name: 'Blog',
  },
  {
    Component: BlogAnotherNew,
    path: '/recommended-blogs/:blogId',
    exact: true,
    id: 'statisSiteUnderBlog',
    routePath: '/recommended-blogs/:blogNewId',
    name: 'BlogNew',
  },
]
export default blogRoutes