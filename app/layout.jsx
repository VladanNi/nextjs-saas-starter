import { ClerkProvider } from '@clerk/nextjs';
import './styles.css';
export default function Layout({children}) {
  return <ClerkProvider><html lang="en"><body>{children}</body></html></ClerkProvider>;
}
