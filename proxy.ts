import { cookies } from 'next/headers'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
 
export async function proxy(request: NextRequest) {
    if(request.url.includes('/welcome')) {
      const cookieStore = await cookies();
      const loggedIn = cookieStore.get('loggedIn');
      if (loggedIn?.value !== "true") {
        return NextResponse.redirect(new URL('/', request.url))
      }
  }  
  return NextResponse.next();
}
 
export const config = {
  matcher: '/welcome/:path*',
}