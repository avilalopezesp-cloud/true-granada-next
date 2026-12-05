import { Suspense } from 'react';
import PortalClient from './PortalClient';

export const metadata = { title: 'Portal de colaboradores | TRUE Granada', robots: { index: false, follow: false } };

export default function Portal() {
  return <Suspense><PortalClient /></Suspense>;
}
