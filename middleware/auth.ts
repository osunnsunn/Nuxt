export default defineNuxtRouteMiddleware((to, from) => {
  if (to.path !== '/admin') {
    return abortNavigation(
      createError({ statusCode: 403, message: '認証されていません' })
    );
  }
  if (to.query.test !== 'foo') {
    return navigateTo("/about");
  }
});