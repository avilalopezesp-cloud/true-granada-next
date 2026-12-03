import AdminClient from './AdminClient';

export const metadata = { title: 'Panel TRUE', robots: { index: false, follow: false } };

export default function Admin() {
  return <AdminClient />;
}
