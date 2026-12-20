import { Metadata } from 'next';
import { db } from '@/lib/firebase';
import { collection, getDocs, query, where, limit, doc, getDoc } from 'firebase/firestore';
import { notFound } from 'next/navigation';
import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import Image from 'next/image';
import ShareButtons from '@/components/blog/ShareButtons';
import BlogViewTracker from '@/components/blog/BlogViewTracker';

import { staticBlogs } from '@/lib/staticBlogs';
import Breadcrumbs from '@/components/Breadcrumbs';
import BlogDownloadCTA from '@/components/blog/BlogDownloadCTA';
import RelatedPosts from '@/components/blog/RelatedPosts';

export const dynamic = 'force-dynamic';

async function getBlog(slug: string) {
  let firestoreBlog: any = null;
  try {
    const blogsRef = collection(db, 'blogs');
    const q = query(blogsRef, where('slug', '==', slug), limit(1));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      firestoreBlog = { id: snapshot.docs[0].id, ...snapshot.docs[0].data() };
    } else {
      const docRef = doc(db, 'blogs', slug);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        firestoreBlog = { id: docSnap.id, ...docSnap.data() };
      }
    }
  } catch (error) {
    console.error("Error fetching blog from Firestore:", error);
  }

  if (firestoreBlog?.status === 'Draft') {
    return null;
  }

  // If a full Firestore blog with content exists, return it
  if (firestoreBlog && firestoreBlog.content) {
    return firestoreBlog;
  }

  // Fallback to built-in static blogs, attaching real view count from Firestore
  const staticMatch = staticBlogs.find((b) => b.slug === slug);
  if (staticMatch) {
    const realViews = typeof firestoreBlog?.views === 'number' ? firestoreBlog.views : 0;
    return {
      ...staticMatch,
      id: firestoreBlog?.id || slug,
      views: realViews,
    };
  }

  return firestoreBlog && firestoreBlog.title ? firestoreBlog : null;
}

function calculateReadingTime(content: string) {
  const wordsPerMinute = 200;
  const wordCount = content.split(/\s+/g).length;
  return Math.ceil(wordCount / wordsPerMinute);
}

function getOptimizedOgImage(rawUrl: string | undefined): string {
  if (!rawUrl) return 'https://vyop.in/og-image.png';
  if (rawUrl.includes('res.cloudinary.com')) {
    // Inject Cloudinary transformations for WhatsApp OG limits: 1200x630, low quality JPEG, < 300KB
    return rawUrl.replace('/upload/', '/upload/c_fill,w_1200,h_630,q_60,f_jpg/');
  }
  return rawUrl.startsWith('http') ? rawUrl : `https://vyop.in${rawUrl}`;
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const blog = await getBlog(slug);
  
  if (!blog) {
    return { title: 'Post Not Found | Vyop' };
  }

  const url = `https://vyop.in/blog/${slug}`;
  const rawTitle = (blog.metaTitle || blog.title || 'Blog').trim();
  const cleanBaseTitle = rawTitle.replace(/\s*\|\s*Vyop(?:\s+POS)?\s*$/i, '').trim();
  const finalTitle = `${cleanBaseTitle} | Vyop`;

  return {
    title: {
      absolute: finalTitle,
    },
    description: blog.metaDescription || blog.excerpt,
    keywords: blog.focusKeyword + (blog.secondaryKeywords ? `, ${blog.secondaryKeywords}` : ''),
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: finalTitle,
      description: blog.metaDescription || blog.excerpt,
      url: url,
      siteName: 'Vyop',
      type: 'article',
      publishedTime: blog.date,
      authors: [blog.author || 'Vyop Team'],
      images: [
        {
          url: getOptimizedOgImage(blog.image),
          width: 1200,
          height: 630,
          alt: blog.imageAltText || blog.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: finalTitle,
      description: blog.metaDescription || blog.excerpt,
      images: [getOptimizedOgImage(blog.image)],
      creator: '@vyop_ai',
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  console.log('Fetching blog with slug:', slug);
  const blog = await getBlog(slug);

  if (!blog) {
    notFound();
  }

  const breadcrumbLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', 'position': 1, 'name': 'Home', 'item': 'https://vyop.in' },
      { '@type': 'ListItem', 'position': 2, 'name': 'Blog', 'item': 'https://vyop.in/blog' },
      { '@type': 'ListItem', 'position': 3, 'name': blog.title, 'item': `https://vyop.in/blog/${slug}` }
    ]
  };

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: blog.title,
    description: blog.metaDescription || blog.excerpt,
    image: getOptimizedOgImage(blog.image),
    datePublished: blog.date,
    dateModified: blog.date,
    author: {
      '@type': 'Person',
      name: blog.author || 'Vyop Team',
      jobTitle: blog.authorTitle || 'Expert'
    },
    publisher: {
      '@type': 'Organization',
      name: 'Vyop',
      logo: {
        '@type': 'ImageObject',
        url: 'https://vyop.in/logo.png',
      },
    },
    articleSection: blog.category,
    keywords: blog.focusKeyword + (blog.secondaryKeywords ? `, ${blog.secondaryKeywords}` : '')
  };

  const readingTime = calculateReadingTime(blog.content || '');
  const views = blog.views || 0;
  
  const readableDate = new Date(blog.date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return (
    <main className="min-h-screen bg-white">
      <BlogViewTracker id={blog.id} slug={slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <Navbar />

      <Breadcrumbs
        items={[
          { label: "Blog", href: "/blog" },
          { label: blog.title, href: `/blog/${blog.slug}` },
        ]}
      />

      <article className="pt-24 pb-20 px-6 max-w-4xl mx-auto">
        <header className="mb-12 text-center md:text-left">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2 mb-6">
            <span className="px-4 py-1.5 rounded-full bg-gray-100 text-gray-700 text-sm font-bold tracking-wide uppercase">
              {blog.category}
            </span>
            <span className="text-gray-400 text-sm font-medium">•</span>
            <span className="text-gray-500 text-sm font-medium">{readableDate}</span>
            <span className="text-gray-400 text-sm font-medium">•</span>
            <span className="text-gray-500 text-sm font-medium">{readingTime} min read</span>
            <span className="text-gray-400 text-sm font-medium">•</span>
            <span className="flex items-center gap-1.5 text-gray-500 text-sm font-medium">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400">
                <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
              {views.toLocaleString()} views
            </span>
          </div>
          
          <h1 
            className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-[var(--text-primary)] mb-6 leading-tight"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {blog.title}
          </h1>
          
          <div className="flex items-center justify-center md:justify-start gap-3 mt-8">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[var(--brand-primary)] to-[var(--brand-secondary)] flex items-center justify-center text-white font-bold text-lg">
              {blog.author ? blog.author[0].toUpperCase() : 'V'}
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-900 leading-tight">{blog.author || 'Vyop Team'}</p>
              <p className="text-xs text-gray-500">{blog.authorTitle || 'Founder, Vyop'}</p>
            </div>
          </div>
        </header>

        {blog.image && (
          <div className="relative w-full aspect-[2/1] rounded-3xl overflow-hidden mb-12 shadow-lg">
            <img 
              src={blog.image} 
              alt={blog.imageAltText || blog.title}
              className="w-full h-full object-cover"
            />
          </div>
        )}

        <div 
          className="prose prose-lg md:prose-xl max-w-none prose-headings:font-display prose-headings:font-bold prose-a:text-[var(--brand-primary)] prose-img:rounded-2xl"
          dangerouslySetInnerHTML={{ __html: blog.content || blog.excerpt || '' }}
        />

        <BlogDownloadCTA postTitle={blog.title} />

        <ShareButtons url={`https://vyop.in/blog/${blog.slug}`} title={blog.title} />

        <RelatedPosts currentSlug={blog.slug} />
      </article>

      <Footer />
    </main>
  );
}
