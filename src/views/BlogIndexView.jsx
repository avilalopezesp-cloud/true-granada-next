import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import BlogListClient from './BlogListClient';

export default function BlogIndexView() {
  return (
    <>
      <Nav />
      <BlogListClient />
      <Footer />
    </>
  );
}
