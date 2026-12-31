import GuestLayout from '@/layouts/guest-layout';
import { Head, Link, useForm } from '@inertiajs/react';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Bold,
    Check,
    Code,
    Edit3,
    Eye,
    Image as ImageIcon,
    Italic,
    Link as LinkIcon,
    List,
    ListOrdered,
    Quote,
    Send,
    Trash2,
    X,
} from 'lucide-react';
import React, { useEffect, useRef, useState } from 'react';

interface CreatePostProps {
    allhashtags: string[];
}

export default function CreatePost({ allhashtags }: CreatePostProps) {
    const { data, setData, post, processing, errors } = useForm<{
        title: string;
        description: string;
        hashtag: string;
        image: File | null;
        allow_comments: boolean;
    }>({
        title: '',
        description: '',
        hashtag: '',
        image: null,
        allow_comments: true,
    });

    const [activeTab, setActiveTab] = useState<'write' | 'preview'>('write');
    const [formatMode, setFormatMode] = useState<'html' | 'markdown'>('html');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [tagInput, setTagInput] = useState<string>('');
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [imageSizeMB, setImageSizeMB] = useState<string | null>(null);
    const [hasDraft, setHasDraft] = useState<boolean>(false);
    const [draftSavedTime, setDraftSavedTime] = useState<string | null>(null);

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const DRAFT_KEY = 'setudown_blog_post_draft';

    // Load draft from localStorage on mount
    useEffect(() => {
        const savedDraft = localStorage.getItem(DRAFT_KEY);
        if (savedDraft) {
            try {
                const parsed = JSON.parse(savedDraft);
                if (parsed.title || parsed.description || (parsed.tags && parsed.tags.length > 0)) {
                    setData((prev) => ({
                        ...prev,
                        title: parsed.title || '',
                        description: parsed.description || '',
                        hashtag: parsed.tags ? parsed.tags.join(',') : '',
                    }));
                    if (parsed.tags) setSelectedTags(parsed.tags);
                    setHasDraft(true);
                    if (parsed.savedAt) setDraftSavedTime(new Date(parsed.savedAt).toLocaleTimeString());
                }
            } catch (err) {
                console.error('Error loading draft:', err);
            }
        }
    }, []);

    // Autosave draft
    useEffect(() => {
        if (!data.title && !data.description && selectedTags.length === 0) return;

        const timeout = setTimeout(() => {
            const draftObj = {
                title: data.title,
                description: data.description,
                tags: selectedTags,
                savedAt: new Date().toISOString(),
            };
            localStorage.setItem(DRAFT_KEY, JSON.stringify(draftObj));
            setHasDraft(true);
            setDraftSavedTime(new Date().toLocaleTimeString());
        }, 1000);

        return () => clearTimeout(timeout);
    }, [data.title, data.description, selectedTags]);

    // Clear Draft
    const handleClearDraft = () => {
        if (confirm('Are you sure you want to clear this draft?')) {
            localStorage.removeItem(DRAFT_KEY);
            setData({
                title: '',
                description: '',
                hashtag: '',
                image: null,
                allow_comments: true,
            });
            setSelectedTags([]);
            setImagePreview(null);
            setImageSizeMB(null);
            setHasDraft(false);
            setDraftSavedTime(null);
        }
    };

    // Sync selectedTags to form data.hashtag
    const updateTags = (tags: string[]) => {
        setSelectedTags(tags);
        setData('hashtag', tags.join(','));
    };

    // Add Tag
    const handleAddTag = (tagToAdd: string) => {
        const cleaned = tagToAdd
            .trim()
            .replace(/^#/, '')
            .replace(/[^A-Za-z0-9_-]/g, '');
        if (!cleaned) return;
        if (selectedTags.length >= 5) {
            alert('You can select up to 5 topics.');
            return;
        }
        if (!selectedTags.includes(cleaned)) {
            updateTags([...selectedTags, cleaned]);
        }
        setTagInput('');
    };

    // Remove Tag
    const handleRemoveTag = (index: number) => {
        const newTags = selectedTags.filter((_, i) => i !== index);
        updateTags(newTags);
    };

    // Handle Image Selection
    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                alert('Image must be less than 5MB.');
                return;
            }
            setData('image', file);
            setImageSizeMB((file.size / (1024 * 1024)).toFixed(2));
            const reader = new FileReader();
            reader.onload = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setData('image', null);
        setImagePreview(null);
        setImageSizeMB(null);
    };

    // Insert formatting helper
    const insertFormat = (before: string, after: string = '') => {
        const textarea = textareaRef.current;
        if (!textarea) return;

        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const previousText = textarea.value;
        const selectedText = previousText.substring(start, end) || (formatMode === 'html' ? 'Your content' : 'text');

        const replacement = before + selectedText + after;
        const newText = previousText.substring(0, start) + replacement + previousText.substring(end);

        setData('description', newText);

        setTimeout(() => {
            textarea.focus();
            textarea.setSelectionRange(start + before.length, start + before.length + selectedText.length);
        }, 10);
    };

    // Formatting button action based on current mode (HTML or Markdown)
    const handleFormat = (type: 'bold' | 'italic' | 'h2' | 'h3' | 'ul' | 'ol' | 'quote' | 'link' | 'code' | 'p' | 'hr') => {
        if (formatMode === 'html') {
            switch (type) {
                case 'bold':
                    insertFormat('<strong>', '</strong>');
                    break;
                case 'italic':
                    insertFormat('<em>', '</em>');
                    break;
                case 'h2':
                    insertFormat('<h2>', '</h2>');
                    break;
                case 'h3':
                    insertFormat('<h3>', '</h3>');
                    break;
                case 'ul':
                    insertFormat('<ul>\n  <li>', '</li>\n</ul>');
                    break;
                case 'ol':
                    insertFormat('<ol>\n  <li>', '</li>\n</ol>');
                    break;
                case 'quote':
                    insertFormat('<blockquote>', '</blockquote>');
                    break;
                case 'link':
                    insertFormat('<a href="https://example.com" target="_blank">', '</a>');
                    break;
                case 'code':
                    insertFormat('<code>', '</code>');
                    break;
                case 'p':
                    insertFormat('<p>', '</p>');
                    break;
                case 'hr':
                    insertFormat('<hr />\n');
                    break;
            }
        } else {
            switch (type) {
                case 'bold':
                    insertFormat('**', '**');
                    break;
                case 'italic':
                    insertFormat('*', '*');
                    break;
                case 'h2':
                    insertFormat('## ');
                    break;
                case 'h3':
                    insertFormat('### ');
                    break;
                case 'ul':
                    insertFormat('- ');
                    break;
                case 'ol':
                    insertFormat('1. ');
                    break;
                case 'quote':
                    insertFormat('> ');
                    break;
                case 'link':
                    insertFormat('[Link Title](', ')');
                    break;
                case 'code':
                    insertFormat('`', '`');
                    break;
                case 'p':
                    insertFormat('\n\n');
                    break;
                case 'hr':
                    insertFormat('\n---\n');
                    break;
            }
        }
    };

    // Robust HTML & Markdown live preview renderer
    const renderPreview = (content: string) => {
        if (!content || !content.trim()) {
            return '<p class="text-brand-muted italic">Nothing to preview yet. Start writing your content in HTML or Markdown...</p>';
        }

        let html = content;

        // Parse markdown shortcuts if present
        html = html
            .replace(/^### (.*$)/gim, '<h3 class="font-serif text-2xl font-bold text-brand-ink mt-6 mb-3">$1</h3>')
            .replace(/^## (.*$)/gim, '<h2 class="font-serif text-3xl font-bold text-brand-ink mt-8 mb-4">$1</h2>')
            .replace(/^# (.*$)/gim, '<h1 class="font-serif text-4xl font-bold text-brand-ink mt-8 mb-4">$1</h1>')
            .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-brand-green pl-4 italic text-brand-muted my-4">$1</blockquote>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/`([^`]+)`/g, '<code class="rounded bg-brand-cream px-1.5 py-0.5 text-brand-green-deep font-mono text-sm">$1</code>')
            .replace(
                /\[([^\]]+)\]\(([^)]+)\)/g,
                '<a href="$2" target="_blank" rel="noopener noreferrer" class="text-brand-green underline hover:text-brand-green-deep">$1</a>',
            );

        // If the content is plain text without HTML block tags, wrap newlines into paragraphs
        if (!/<(p|div|h[1-6]|ul|ol|table|blockquote|section|header|article|pre)/i.test(html)) {
            html = html
                .split(/\n\n+/)
                .map((p) => `<p class="my-4 text-brand-text leading-relaxed">${p.replace(/\n/g, '<br/>')}</p>`)
                .join('');
        }

        return `<div class="prose prose-lg max-w-none text-brand-text leading-relaxed prose-headings:font-serif prose-headings:text-brand-ink prose-a:text-brand-green prose-img:rounded-2xl">${html}</div>`;
    };

    // Calculate reading time & word count (strips HTML for accurate metric)
    const strippedText = data.description.replace(/<[^>]*>/g, '').trim();
    const wordsCount = strippedText ? strippedText.split(/\s+/).filter(Boolean).length : 0;
    const readTimeMinutes = Math.max(1, Math.ceil(wordsCount / 200));

    // Submit handler
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        post(route('create'), {
            forceFormData: true,
            onSuccess: () => {
                localStorage.removeItem(DRAFT_KEY);
            },
        });
    };

    return (
        <GuestLayout>
            <Head title="Write an Article – Setudown Blog" />

            <div className="bg-brand-cream/60 border-brand-cream-light border-b py-4">
                <div className="mx-auto flex max-w-4xl items-center justify-between px-6">
                    <Link
                        href={route('blog')}
                        className="text-brand-green-deep hover:text-brand-green inline-flex items-center gap-2 text-sm font-medium transition-colors"
                    >
                        <ArrowLeft size={16} />
                        <span>Back to Blog</span>
                    </Link>

                    {hasDraft && (
                        <div className="flex items-center gap-3">
                            <span className="text-brand-green-deep bg-brand-green/10 border-brand-green/20 flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium">
                                <Check size={12} />
                                Autosaved {draftSavedTime ? `at ${draftSavedTime}` : ''}
                            </span>
                            <button
                                type="button"
                                onClick={handleClearDraft}
                                className="text-brand-muted text-xs transition-colors hover:text-red-500"
                            >
                                Clear Draft
                            </button>
                        </div>
                    )}
                </div>
            </div>

            <main className="bg-brand-cream-light/30 min-h-screen py-10">
                <div className="mx-auto max-w-4xl px-6">
                    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="mb-8">
                        <h1 className="text-brand-ink font-serif text-3xl font-bold sm:text-4xl">Share Your Relocation Story</h1>
                        <p className="text-brand-muted mt-2">
                            Write your guide using raw HTML or standard formatting. Full HTML markup (`&lt;p&gt;`, `&lt;h2&gt;`, `&lt;ul&gt;`,
                            `&lt;img&gt;`, `&lt;a&gt;`) is supported.
                        </p>
                    </motion.div>

                    <form onSubmit={handleSubmit} className="space-y-8">
                        {/* Title Input */}
                        <div className="border-brand-cream-light rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
                            <label className="text-brand-ink mb-2 block text-sm font-bold">
                                Post Title <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                value={data.title}
                                onChange={(e) => setData('title', e.target.value)}
                                placeholder="e.g. Moving to Lagos? 7 Crucial Tips for Finding an Apartment in Lekki"
                                maxLength={150}
                                className={`bg-brand-cream-light/20 text-brand-ink placeholder:text-brand-muted/60 w-full rounded-2xl border p-4 font-serif text-base font-bold placeholder:font-sans placeholder:font-normal focus:bg-white focus:ring-2 focus:outline-none sm:text-lg ${
                                    errors.title
                                        ? 'border-red-400 focus:ring-red-400'
                                        : 'border-brand-cream-light focus:border-brand-green focus:ring-brand-green/20'
                                }`}
                            />
                            <div className="text-brand-muted mt-2 flex items-center justify-between text-xs">
                                <span>
                                    {errors.title ? (
                                        <span className="font-medium text-red-500">{errors.title}</span>
                                    ) : (
                                        'Between 6 and 150 characters.'
                                    )}
                                </span>
                                <span>{data.title.length} / 150</span>
                            </div>
                        </div>

                        {/* Optional Featured Image Box */}
                        <div className="border-brand-cream-light rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
                            <label className="text-brand-ink mb-1 block text-sm font-bold">
                                Featured Cover Image <span className="text-brand-muted text-xs font-normal">(Optional)</span>
                            </label>
                            <p className="text-brand-muted mb-4 text-xs">Recommended 1200x600px. JPG, PNG or WebP under 5MB.</p>

                            {imagePreview ? (
                                <div className="border-brand-cream-light bg-brand-cream relative overflow-hidden rounded-2xl border">
                                    <img src={imagePreview} alt="Cover preview" className="h-64 w-full object-cover" />
                                    <div className="absolute top-3 right-3 flex items-center gap-2">
                                        {imageSizeMB && (
                                            <span className="rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                                                {imageSizeMB} MB
                                            </span>
                                        )}
                                        <button
                                            type="button"
                                            onClick={handleRemoveImage}
                                            className="inline-flex items-center gap-1 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white shadow transition hover:bg-red-700"
                                        >
                                            <Trash2 size={13} />
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <label className="border-brand-cream-light bg-brand-cream-light/20 hover:border-brand-green hover:bg-brand-cream/30 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed p-8 text-center transition">
                                    <div className="bg-brand-green/10 text-brand-green-deep mb-3 flex h-12 w-12 items-center justify-center rounded-full">
                                        <ImageIcon size={24} />
                                    </div>
                                    <span className="text-brand-ink text-sm font-semibold">Click to upload cover photo</span>
                                    <span className="text-brand-muted mt-1 text-xs">or drag and drop your image file</span>
                                    <input
                                        type="file"
                                        accept="image/jpeg,image/png,image/jpg,image/webp"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </label>
                            )}
                            {errors.image && <p className="mt-2 text-xs text-red-500">{errors.image}</p>}
                        </div>

                        {/* Article Content & HTML/Rich Editor */}
                        <div className="border-brand-cream-light rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
                            <div className="border-brand-cream-light mb-4 flex flex-wrap items-center justify-between gap-4 border-b pb-4">
                                <div className="flex items-center gap-3">
                                    <label className="text-brand-ink text-sm font-bold">
                                        Article Content (HTML / Text) <span className="text-red-500">*</span>
                                    </label>
                                    <span className="bg-brand-green/10 text-brand-green-deep rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                                        HTML Supported
                                    </span>
                                </div>

                                <div className="flex items-center gap-3">
                                    {/* Format syntax mode toggle */}
                                    <div className="bg-brand-cream text-brand-muted flex rounded-lg p-0.5 text-[11px] font-semibold">
                                        <button
                                            type="button"
                                            onClick={() => setFormatMode('html')}
                                            className={`rounded-md px-2.5 py-1 transition ${
                                                formatMode === 'html' ? 'text-brand-green-deep bg-white shadow-xs' : 'hover:text-brand-ink'
                                            }`}
                                        >
                                            HTML Tags
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setFormatMode('markdown')}
                                            className={`rounded-md px-2.5 py-1 transition ${
                                                formatMode === 'markdown' ? 'text-brand-green-deep bg-white shadow-xs' : 'hover:text-brand-ink'
                                            }`}
                                        >
                                            Markdown
                                        </button>
                                    </div>

                                    {/* Tab Toggle */}
                                    <div className="bg-brand-cream-light flex rounded-xl p-1 text-xs font-semibold">
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('write')}
                                            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 transition ${
                                                activeTab === 'write'
                                                    ? 'text-brand-green-deep bg-white shadow-sm'
                                                    : 'text-brand-muted hover:text-brand-ink'
                                            }`}
                                        >
                                            <Edit3 size={14} />
                                            <span>Write</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setActiveTab('preview')}
                                            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 transition ${
                                                activeTab === 'preview'
                                                    ? 'text-brand-green-deep bg-white shadow-sm'
                                                    : 'text-brand-muted hover:text-brand-ink'
                                            }`}
                                        >
                                            <Eye size={14} />
                                            <span>Live Preview</span>
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {activeTab === 'write' ? (
                                <div>
                                    {/* Formatting Toolbar */}
                                    <div className="bg-brand-cream-light/60 border-brand-cream-light mb-3 flex flex-wrap items-center gap-1.5 rounded-2xl border p-2 text-xs">
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('bold')}
                                            title="Bold"
                                            className="text-brand-ink flex items-center gap-1 rounded-lg p-2 transition hover:bg-white"
                                        >
                                            <Bold size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('italic')}
                                            title="Italic"
                                            className="text-brand-ink flex items-center gap-1 rounded-lg p-2 transition hover:bg-white"
                                        >
                                            <Italic size={15} />
                                        </button>
                                        <div className="bg-brand-cream mx-1 h-4 w-px" />
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('h2')}
                                            title="Heading 2"
                                            className="text-brand-ink rounded-lg px-2 py-1.5 font-bold transition hover:bg-white"
                                        >
                                            H2
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('h3')}
                                            title="Heading 3"
                                            className="text-brand-ink rounded-lg px-2 py-1.5 font-bold transition hover:bg-white"
                                        >
                                            H3
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('p')}
                                            title="Paragraph"
                                            className="text-brand-ink rounded-lg px-2 py-1.5 font-semibold transition hover:bg-white"
                                        >
                                            &lt;p&gt;
                                        </button>
                                        <div className="bg-brand-cream mx-1 h-4 w-px" />
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('ul')}
                                            title="Bullet List"
                                            className="text-brand-ink rounded-lg p-2 transition hover:bg-white"
                                        >
                                            <List size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('ol')}
                                            title="Numbered List"
                                            className="text-brand-ink rounded-lg p-2 transition hover:bg-white"
                                        >
                                            <ListOrdered size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('quote')}
                                            title="Blockquote"
                                            className="text-brand-ink rounded-lg p-2 transition hover:bg-white"
                                        >
                                            <Quote size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('link')}
                                            title="Link"
                                            className="text-brand-ink rounded-lg p-2 transition hover:bg-white"
                                        >
                                            <LinkIcon size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('code')}
                                            title="Code"
                                            className="text-brand-ink rounded-lg p-2 transition hover:bg-white"
                                        >
                                            <Code size={15} />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleFormat('hr')}
                                            title="Divider Line"
                                            className="text-brand-muted rounded-lg px-2 py-1 text-[11px] transition hover:bg-white"
                                        >
                                            &lt;hr/&gt;
                                        </button>
                                    </div>

                                    <textarea
                                        ref={textareaRef}
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        placeholder="Write your article in HTML or text... (e.g. <p>Welcome to Lagos...</p> or headings, paragraphs, and lists)"
                                        rows={14}
                                        className={`bg-brand-cream-light/10 text-brand-text w-full rounded-2xl border p-4 font-mono text-sm leading-relaxed focus:bg-white focus:ring-2 focus:outline-none sm:text-base ${
                                            errors.description
                                                ? 'border-red-400 focus:ring-red-400'
                                                : 'border-brand-cream-light focus:border-brand-green focus:ring-brand-green/20'
                                        }`}
                                    />
                                </div>
                            ) : (
                                <div
                                    className="border-brand-cream-light bg-brand-cream-light/10 min-h-[350px] rounded-2xl border p-6"
                                    dangerouslySetInnerHTML={{ __html: renderPreview(data.description) }}
                                />
                            )}

                            <div className="text-brand-muted mt-3 flex flex-wrap items-center justify-between text-xs">
                                <div>{errors.description && <span className="font-medium text-red-500">{errors.description}</span>}</div>
                                <div className="flex items-center gap-4">
                                    <span>{wordsCount} words</span>
                                    <span>•</span>
                                    <span>~{readTimeMinutes} min read</span>
                                </div>
                            </div>
                        </div>

                        {/* Topics & Hashtags */}
                        <div className="border-brand-cream-light rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
                            <label className="text-brand-ink mb-1 block text-sm font-bold">
                                Topics &amp; Hashtags <span className="text-brand-muted text-xs font-normal">(Up to 5)</span>
                            </label>
                            <p className="text-brand-muted mb-4 text-xs">Categorize your article so readers can discover it easily.</p>

                            {/* Tag Input */}
                            <div className="mb-4 flex gap-2">
                                <input
                                    type="text"
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            e.preventDefault();
                                            handleAddTag(tagInput);
                                        }
                                    }}
                                    placeholder="Type a topic (e.g. Housing, Lagos, Visas) and press Enter"
                                    className="border-brand-cream-light bg-brand-cream-light/20 text-brand-ink focus:border-brand-green flex-grow rounded-2xl border p-3 text-sm focus:bg-white focus:outline-none"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleAddTag(tagInput)}
                                    className="bg-brand-green/10 text-brand-green-deep border-brand-green/20 hover:bg-brand-green rounded-2xl border px-5 text-sm font-semibold transition hover:text-white"
                                >
                                    Add
                                </button>
                            </div>

                            {/* Selected Tags Display */}
                            {selectedTags.length > 0 && (
                                <div className="bg-brand-cream-light/40 border-brand-cream-light mb-4 flex flex-wrap gap-2 rounded-2xl border p-3">
                                    {selectedTags.map((tag, idx) => (
                                        <span
                                            key={idx}
                                            className="bg-brand-green inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold text-white shadow-sm"
                                        >
                                            #{tag}
                                            <button type="button" onClick={() => handleRemoveTag(idx)} className="hover:text-red-200">
                                                <X size={13} />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Existing Tags Chips */}
                            {allhashtags && allhashtags.length > 0 && (
                                <div>
                                    <span className="text-brand-muted mb-2 block text-xs font-medium">Or pick from popular topics:</span>
                                    <div className="flex flex-wrap gap-2">
                                        {allhashtags.slice(0, 12).map((tag, idx) => (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => handleAddTag(tag)}
                                                disabled={selectedTags.includes(tag)}
                                                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                                                    selectedTags.includes(tag)
                                                        ? 'cursor-not-allowed bg-gray-100 text-gray-400'
                                                        : 'bg-brand-cream text-brand-ink hover:bg-brand-green/10 hover:text-brand-green-deep border-brand-cream-light border'
                                                }`}
                                            >
                                                #{tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                            {errors.hashtag && <p className="mt-2 text-xs text-red-500">{errors.hashtag}</p>}
                        </div>

                        {/* Settings & Comments Toggle */}
                        <div className="border-brand-cream-light rounded-3xl border bg-white p-6 shadow-sm sm:p-8">
                            <label className="flex cursor-pointer items-center gap-3">
                                <input
                                    type="checkbox"
                                    checked={data.allow_comments}
                                    onChange={(e) => setData('allow_comments', e.target.checked)}
                                    className="border-brand-cream-light text-brand-green focus:ring-brand-green h-5 w-5 rounded-md"
                                />
                                <div>
                                    <span className="text-brand-ink block text-sm font-bold">Enable Reader Discussion</span>
                                    <span className="text-brand-muted text-xs">
                                        Allow other members and community newcomers to comment and ask questions on this post.
                                    </span>
                                </div>
                            </label>
                        </div>

                        {/* Submit Button Bar */}
                        <div className="flex items-center justify-between pt-4">
                            <Link
                                href={route('blog')}
                                className="border-brand-cream-light text-brand-muted hover:text-brand-ink hover:bg-brand-cream rounded-xl border bg-white px-6 py-3 text-sm font-semibold transition"
                            >
                                Cancel
                            </Link>

                            <button
                                type="submit"
                                disabled={processing}
                                className="from-brand-gold-bright to-brand-gold text-brand-ink shadow-brand-gold/20 inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-8 py-3.5 text-base font-bold shadow-lg transition duration-300 hover:scale-105 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <Send size={18} />
                                <span>{processing ? 'Publishing...' : 'Publish Article'}</span>
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </GuestLayout>
    );
}
