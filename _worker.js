export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    // Check for maintenance mode via environment variable
    const maintenance = env.MAINTENANCE_MODE === 'true';
    
    if (maintenance && !url.pathname.startsWith('/maintenance')) {
      // Redirect to maintenance page
      return Response.redirect(new URL('/maintenance.html', url.origin), 302);
    }
    
    // Otherwise, serve the static site normally
    // Cloudflare Pages will handle static assets
    return env.ASSETS.fetch(request);
  }
};
