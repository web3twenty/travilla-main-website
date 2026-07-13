import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Calendar, 
  Clock, 
  Heart, 
  MessageSquare, 
  Share2, 
  Search, 
  ArrowRight, 
  Filter, 
  ArrowLeft, 
  ThumbsUp, 
  Copy, 
  Check, 
  Send,
  ExternalLink,
  Tag
} from 'lucide-react';
import { BLOG_POSTS, BlogPost } from '../data/blogData';

interface BlogSectionProps {
  onNavigate: (page: string) => void;
}

// ----------------------------------------------------
// 1. Homepage Blog Section (Teaser of latest 3 posts)
// ----------------------------------------------------
export function BlogSection({ onNavigate }: BlogSectionProps) {
  // Take latest 3 posts
  const featuredPosts = BLOG_POSTS.slice(0, 3);
  const [likesState, setLikesState] = useState<Record<string, number>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleLike = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setLikesState(prev => ({
      ...prev,
      [id]: (prev[id] ?? BLOG_POSTS.find(p => p.id === id)!.likes) + 1
    }));
  };

  const handleCopyLink = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const mockUrl = `${window.location.origin}/blog/${id}`;
    navigator.clipboard.writeText(mockUrl).then(() => {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 text-xs font-bold tracking-wider text-emerald-600 uppercase mb-3">
            <BookOpen className="h-3.5 w-3.5" />
            <span>Travila Tourism Blog</span>
          </span>
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight sm:text-3xl">
            ভ্রমণকাহিনি, টিপস ও গাইডলাইনস
          </h2>
          <p className="mt-2 text-sm text-slate-500 max-w-xl">
            হোটেল রিভিউ, অপ্রকাশিত সুন্দর জায়গা এবং পরিবেশ-বান্ধব ট্যুরিজম নিয়ে আমাদের বিশেষজ্ঞদের চমৎকার সব আর্টিকেল ও ফিচার কন্টেন্ট।
          </p>
        </div>

        <button
          onClick={() => onNavigate('blog')}
          className="inline-flex items-center gap-2 rounded-xl bg-slate-950 hover:bg-emerald-600 text-white font-bold text-xs py-3.5 px-6 transition-all shadow-md shrink-0 self-center md:self-end cursor-pointer"
        >
          <span>Read All Articles</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {featuredPosts.map((post) => {
          const currentLikes = likesState[post.id] ?? post.likes;
          return (
            <div
              key={post.id}
              onClick={() => onNavigate(`blog-post-${post.id}`)}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer"
            >
              {/* Category tag & Image */}
              <div className="h-52 overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
                  {post.category}
                </span>
                <span className="absolute bottom-3 right-3 bg-slate-900/85 text-white text-[9px] font-medium px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                  <Clock className="h-2.5 w-2.5" />
                  <span>{post.readTime}</span>
                </span>
              </div>

              {/* Body */}
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-semibold">{post.date}</span>
                  <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                    {post.excerpt}
                  </p>
                </div>

                {/* Footer buttons */}
                <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-7 w-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700">
                      {post.author.name.charAt(0)}
                    </div>
                    <span className="text-[10px] font-bold text-slate-600">{post.author.name}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* Share Option */}
                    <button
                      onClick={(e) => handleCopyLink(post.id, e)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-slate-50 transition-colors relative"
                      title="Copy Article Link"
                    >
                      {copiedId === post.id ? (
                        <Check className="h-3.5 w-3.5 text-emerald-600" />
                      ) : (
                        <Share2 className="h-3.5 w-3.5" />
                      )}
                      {copiedId === post.id && (
                        <span className="absolute bottom-full mb-1 left-1/2 -translate-x-1/2 text-[9px] font-bold bg-slate-900 text-white px-2 py-0.5 rounded shadow-sm whitespace-nowrap">
                          Copied!
                        </span>
                      )}
                    </button>

                    {/* Like button */}
                    <button
                      onClick={(e) => handleLike(post.id, e)}
                      className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-rose-500 transition-colors"
                    >
                      <Heart className="h-3.5 w-3.5 fill-rose-50 hover:fill-rose-500" />
                      <span>{currentLikes}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-10 text-center md:hidden">
        <button
          onClick={() => onNavigate('blog')}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-white border border-slate-200 text-slate-800 hover:bg-slate-50 font-bold text-xs py-3 px-6 w-full transition-all shadow-xs cursor-pointer"
        >
          <span>Read All Articles</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}

// ----------------------------------------------------
// 2. Dedicated Full-Page Blog (with Search, Filter)
// ----------------------------------------------------
interface BlogPageProps {
  onNavigate: (page: string) => void;
  initialPostId?: string | null;
}

interface Comment {
  id: string;
  author: string;
  date: string;
  text: string;
}

export function BlogPage({ onNavigate, initialPostId }: BlogPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [likesState, setLikesState] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    BLOG_POSTS.forEach(p => {
      initial[p.id] = p.likes;
    });
    return initial;
  });

  // Modal / Detail state
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  
  // Localized comments mock DB
  const [commentsState, setCommentsState] = useState<Record<string, Comment[]>>({
    'blog-1': [
      { id: 'c1', author: 'মাকসুদুর রহমান', date: 'July 11, 2026', text: 'চমৎকার রিভিউ! আগামী মাসে দ্যা প্যালেস যাওয়ার প্ল্যান আছে, এই আর্টিকেলটা খুব কাজে লাগলো।' },
      { id: 'c2', author: 'ফারজানা শিমু', date: 'July 11, 2026', text: 'ওখানকার ইনফিনিটি পুলটি আসলেও অসাধারণ।' }
    ],
    'blog-2': [
      { id: 'c3', author: 'সাকিব চৌধুরী', date: 'July 09, 2026', text: 'বর্ষার সাজেক আসলেই স্বর্গীয়। টিপস গুলোর জন্য অনেক ধন্যবাদ!' }
    ]
  });

  // Comment Form state
  const [newCommentName, setNewCommentName] = useState('');
  const [newCommentText, setNewCommentText] = useState('');

  // Share Dialog state
  const [activeShareId, setActiveShareId] = useState<string | null>(null);
  const [shareToast, setShareToast] = useState<string | null>(null);

  // Set initial post if directed from homepage teaser click
  useEffect(() => {
    if (initialPostId) {
      const found = BLOG_POSTS.find(p => p.id === initialPostId);
      if (found) {
        setActivePost(found);
      }
    }
  }, [initialPostId]);

  // Scroll to top when view shifts
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePost]);

  const categories = ['All', 'Hotel Features', 'Travel Guides', 'Eco-Tourism', 'Hidden Gems'];

  const filteredPosts = BLOG_POSTS.filter(post => {
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          post.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleLike = (id: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLikesState(prev => ({
      ...prev,
      [id]: prev[id] + 1
    }));
  };

  const triggerShareAction = (id: string, platform: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const mockUrl = `${window.location.origin}/blog/${id}`;
    
    if (platform === 'copy') {
      navigator.clipboard.writeText(mockUrl).then(() => {
        setShareToast('লিঙ্কটি ক্লিপবোর্ডে কপি করা হয়েছে!');
        setTimeout(() => setShareToast(null), 3000);
      });
    } else {
      setShareToast(`${platform} এ সফলভাবে শেয়ার করার সিমুলেশন করা হয়েছে!`);
      setTimeout(() => setShareToast(null), 3000);
    }
    setActiveShareId(null);
  };

  const handleAddComment = (postId: string, e: React.FormEvent) => {
    e.preventDefault();
    if (!newCommentName.trim() || !newCommentText.trim()) return;

    const newComment: Comment = {
      id: `comment-${Date.now()}`,
      author: newCommentName,
      date: 'Just Now',
      text: newCommentText
    };

    setCommentsState(prev => ({
      ...prev,
      [postId]: [newComment, ...(prev[postId] || [])]
    }));

    setNewCommentName('');
    setNewCommentText('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8 font-sans">
      {/* Toast Notification */}
      {shareToast && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-bold py-3 px-5 rounded-xl shadow-xl flex items-center gap-2 border border-slate-800 animate-slideUp">
          <Check className="h-4 w-4 text-emerald-400" />
          <span>{shareToast}</span>
        </div>
      )}

      {activePost ? (
        // ------------------ ARTICLE DETAIL VIEW ------------------
        <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
          {/* Back to Blog Button */}
          <button
            onClick={() => {
              setActivePost(null);
              // Clean up any route variables if passing from App.tsx
              if (initialPostId) {
                onNavigate('blog');
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 hover:text-emerald-600 transition-colors uppercase tracking-wider cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Blog List</span>
          </button>

          {/* Article Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="bg-emerald-50 text-emerald-700 text-[10px] font-extrabold px-3 py-1 rounded-lg border border-emerald-100">
                {activePost.category}
              </span>
              <span className="text-slate-400 text-xs">{activePost.date}</span>
            </div>

            <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-slate-900 leading-tight">
              {activePost.title}
            </h1>

            {/* Author info & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-y border-slate-100 py-4">
              <div className="flex items-center gap-3">
                <img
                  src={activePost.author.avatar}
                  alt={activePost.author.name}
                  className="h-10 w-10 rounded-full object-cover ring-2 ring-emerald-50"
                />
                <div>
                  <h4 className="text-xs font-extrabold text-slate-800">{activePost.author.name}</h4>
                  <p className="text-[10px] text-slate-400">{activePost.author.role}</p>
                </div>
              </div>

              {/* Share & Like actions */}
              <div className="flex items-center gap-3">
                {/* Share Dropdown Button */}
                <div className="relative">
                  <button
                    onClick={() => setActiveShareId(activeShareId === activePost.id ? null : activePost.id)}
                    className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 px-3.5 py-2 text-xs font-bold text-slate-600 cursor-pointer"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    <span>Share</span>
                  </button>

                  {activeShareId === activePost.id && (
                    <div className="absolute right-0 mt-2 z-20 w-48 rounded-xl bg-white p-2 shadow-xl border border-slate-100 space-y-1">
                      <button 
                        onClick={(e) => triggerShareAction(activePost.id, 'Facebook', e)}
                        className="flex w-full items-center justify-between text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 p-2 rounded-lg cursor-pointer"
                      >
                        <span>Share on Facebook</span>
                        <ExternalLink className="h-3 w-3 text-slate-400" />
                      </button>
                      <button 
                        onClick={(e) => triggerShareAction(activePost.id, 'Twitter', e)}
                        className="flex w-full items-center justify-between text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 p-2 rounded-lg cursor-pointer"
                      >
                        <span>Share on Twitter</span>
                        <ExternalLink className="h-3 w-3 text-slate-400" />
                      </button>
                      <button 
                        onClick={(e) => triggerShareAction(activePost.id, 'WhatsApp', e)}
                        className="flex w-full items-center justify-between text-left text-xs font-semibold text-slate-700 hover:bg-slate-50 p-2 rounded-lg cursor-pointer"
                      >
                        <span>Share on WhatsApp</span>
                        <ExternalLink className="h-3 w-3 text-slate-400" />
                      </button>
                      <hr className="border-slate-100" />
                      <button 
                        onClick={(e) => triggerShareAction(activePost.id, 'copy', e)}
                        className="flex w-full items-center justify-between text-left text-xs font-bold text-emerald-600 hover:bg-emerald-50/50 p-2 rounded-lg cursor-pointer"
                      >
                        <span>Copy Link</span>
                        <Copy className="h-3 w-3" />
                      </button>
                    </div>
                  )}
                </div>

                <button
                  onClick={() => handleLike(activePost.id)}
                  className="flex items-center gap-1.5 rounded-xl bg-rose-50 border border-rose-100 hover:bg-rose-100 px-3.5 py-2 text-xs font-extrabold text-rose-600 transition-colors cursor-pointer animate-pulse-once"
                >
                  <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" />
                  <span>{likesState[activePost.id]} Likes</span>
                </button>
              </div>
            </div>
          </div>

          {/* Large Hero Image */}
          <div className="rounded-3xl overflow-hidden shadow-sm h-64 sm:h-96">
            <img
              src={activePost.image}
              alt={activePost.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Main Content */}
          <article className="prose prose-slate max-w-none text-slate-700 leading-relaxed space-y-6 text-sm">
            {activePost.content.split('\n\n').map((paragraph, idx) => (
              <p key={idx} className="whitespace-pre-wrap">
                {paragraph}
              </p>
            ))}
          </article>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
            {activePost.tags.map((tag, i) => (
              <span key={i} className="inline-flex items-center gap-1 bg-slate-100 text-slate-600 text-xs px-3 py-1 rounded-full font-medium">
                <Tag className="h-3 w-3" />
                <span>{tag}</span>
              </span>
            ))}
          </div>

          {/* Interactive Comments Segment */}
          <div className="border-t border-slate-100 pt-8 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <MessageSquare className="h-5 w-5 text-emerald-600" />
                <span>পাঠক মন্তব্য ({(commentsState[activePost.id] || []).length})</span>
              </h3>
            </div>

            {/* Comment Form */}
            <form onSubmit={(e) => handleAddComment(activePost.id, e)} className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100 space-y-3">
              <h4 className="text-xs font-bold text-slate-700">মন্তব্য করুন</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  placeholder="আপনার নাম"
                  value={newCommentName}
                  onChange={(e) => setNewCommentName(e.target.value)}
                  className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                  required
                />
              </div>
              <textarea
                rows={3}
                placeholder="আপনার গঠনমূলক মতামত লিখুন..."
                value={newCommentText}
                onChange={(e) => setNewCommentText(e.target.value)}
                className="w-full text-xs border border-slate-200 rounded-xl px-3 py-2 bg-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
                required
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer"
                >
                  <Send className="h-3 w-3" />
                  <span>Comment Submit</span>
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              {(commentsState[activePost.id] || []).length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-6 border border-dashed border-slate-100 rounded-2xl">
                  এখনো কোনো মন্তব্য করা হয়নি। প্রথম মন্তব্যকারী হোন!
                </p>
              ) : (
                <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto pr-1">
                  {(commentsState[activePost.id] || []).map((comm) => (
                    <div key={comm.id} className="py-4 first:pt-0 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-700 shrink-0">
                          {comm.author.charAt(0)}
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-800">{comm.author}</h4>
                          <span className="text-[9px] text-slate-400">{comm.date}</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 pl-9 leading-relaxed">
                        {comm.text}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : (
        // ------------------ ARTICLE INDEX LIST VIEW ------------------
        <div className="space-y-8 animate-fadeIn">
          {/* Header Hero Banner inside Blog */}
          <div className="rounded-3xl bg-gradient-to-tr from-slate-900 via-slate-800 to-emerald-950 p-8 sm:p-12 text-white relative overflow-hidden shadow-sm">
            <div className="absolute inset-0 bg-radial-gradient from-emerald-500/10 to-transparent opacity-50" />
            <div className="relative z-10 max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full border border-emerald-500/30">
                <BookOpen className="h-3 w-3" />
                <span>Travila Articles & Guides</span>
              </span>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight">Travila Tourism Blog</h1>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                পড়ুন দেশের বিভিন্ন বিলাসবহুল হোটেল, রিসোর্ট ও ট্যুর অপারেটরদের নিয়ে ইন-ডেপথ ফিচার কন্টেন্ট, এবং পরিবেশ-বান্ধব দায়িত্বশীল পর্যটনের বিশেষ গাইডলাইন।
              </p>
            </div>
          </div>

          {/* Search and Filters Bar */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-slate-50 p-4 rounded-2xl border border-slate-100">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search articles, tags or locations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:outline-none focus:border-emerald-500"
              />
            </div>

            {/* Category selection scroll bar */}
            <div className="flex gap-2 overflow-x-auto w-full md:w-auto pb-1 md:pb-0 scrollbar-thin">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-2 text-xs font-bold rounded-lg transition-all whitespace-nowrap cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/10'
                      : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {cat === 'All' ? 'সব কন্টেন্ট' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Main Grid list */}
          {filteredPosts.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-slate-200 bg-white p-20 text-center text-slate-400">
              কোনো ম্যাচিং ব্লগ আর্টিকেল খুঁজে পাওয়া যায়নি। দয়া করে অন্য কিওয়ার্ড বা ক্যাটাগরি ট্রাই করুন।
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => {
                const currentLikes = likesState[post.id];
                return (
                  <div
                    key={post.id}
                    onClick={() => setActivePost(post)}
                    className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-xs hover:shadow-md hover:border-emerald-200 transition-all cursor-pointer"
                  >
                    {/* Category tag & Image */}
                    <div className="h-52 overflow-hidden relative">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <span className="absolute top-3 left-3 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
                        {post.category}
                      </span>
                      <span className="absolute bottom-3 right-3 bg-slate-900/85 text-white text-[9px] font-medium px-2 py-0.5 rounded-full backdrop-blur-xs flex items-center gap-1">
                        <Clock className="h-2.5 w-2.5" />
                        <span>{post.readTime}</span>
                      </span>
                    </div>

                    {/* Body */}
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div className="space-y-2">
                        <span className="text-[10px] text-slate-400 font-semibold">{post.date}</span>
                        <h3 className="text-sm font-bold text-slate-800 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-snug">
                          {post.title}
                        </h3>
                        <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                          {post.excerpt}
                        </p>
                      </div>

                      {/* Footer buttons */}
                      <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img
                            src={post.author.avatar}
                            alt={post.author.name}
                            className="h-7 w-7 rounded-full object-cover shrink-0"
                          />
                          <span className="text-[10px] font-bold text-slate-600">{post.author.name}</span>
                        </div>

                        <div className="flex items-center gap-2 relative">
                          {/* Share Option */}
                          <div className="relative">
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                setActiveShareId(activeShareId === post.id ? null : post.id);
                              }}
                              className="p-1.5 rounded-lg text-slate-400 hover:text-emerald-600 hover:bg-slate-50 transition-colors"
                              title="Share Article"
                            >
                              <Share2 className="h-3.5 w-3.5" />
                            </button>

                            {activeShareId === post.id && (
                              <div className="absolute bottom-full right-0 mb-2 z-20 w-44 rounded-xl bg-white p-2 shadow-xl border border-slate-100 space-y-1">
                                <button 
                                  onClick={(e) => triggerShareAction(post.id, 'Facebook', e)}
                                  className="flex w-full items-center justify-between text-left text-[10px] font-semibold text-slate-700 hover:bg-slate-50 p-2 rounded-lg cursor-pointer"
                                >
                                  <span>Facebook</span>
                                  <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                                </button>
                                <button 
                                  onClick={(e) => triggerShareAction(post.id, 'Twitter', e)}
                                  className="flex w-full items-center justify-between text-left text-[10px] font-semibold text-slate-700 hover:bg-slate-50 p-2 rounded-lg cursor-pointer"
                                >
                                  <span>Twitter</span>
                                  <ExternalLink className="h-2.5 w-2.5 text-slate-400" />
                                </button>
                                <button 
                                  onClick={(e) => triggerShareAction(post.id, 'copy', e)}
                                  className="flex w-full items-center justify-between text-left text-[10px] font-bold text-emerald-600 hover:bg-emerald-50/50 p-2 rounded-lg cursor-pointer"
                                >
                                  <span>Copy Link</span>
                                  <Copy className="h-2.5 w-2.5" />
                                </button>
                              </div>
                            )}
                          </div>

                          {/* Like button */}
                          <button
                            onClick={(e) => handleLike(post.id, e)}
                            className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-400 hover:text-rose-500 transition-colors cursor-pointer"
                          >
                            <Heart className="h-3.5 w-3.5 fill-rose-50 text-slate-300 group-hover:fill-rose-500" />
                            <span>{currentLikes}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
