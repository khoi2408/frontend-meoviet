'use client';

import React from 'react';

interface WebSiteJsonLdProps {
  url?: string;
  name?: string;
  description?: string;
}

export function WebSiteJsonLd({
  url = 'https://meoviet.vn',
  name = 'Mẹo Việt - Mẹo Hay Mỗi Ngày',
  description = 'Nền tảng chia sẻ mẹo Việt Nam hữu ích về nấu ăn, sức khỏe, gia đình, tâm linh và nhiều hơn thế nữa.',
}: WebSiteJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    url,
    name,
    description,
    inLanguage: 'vi-VN',
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${url}/?search={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

interface ArticleJsonLdProps {
  url: string;
  title: string;
  description: string;
  images?: string[];
  datePublished: string;
  dateModified?: string;
  authorName: string;
}

export function ArticleJsonLd({
  url,
  title,
  description,
  images = [],
  datePublished,
  dateModified,
  authorName,
}: ArticleJsonLdProps) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    headline: title,
    description: description || title,
    image: images.length > 0 ? images : ['https://meoviet.vn/icon.svg'],
    datePublished,
    dateModified: dateModified || datePublished,
    author: {
      '@type': 'Person',
      name: authorName || 'Thành viên Mẹo Việt',
    },
    publisher: {
      '@type': 'Organization',
      name: 'Mẹo Việt',
      logo: {
        '@type': 'ImageObject',
        url: 'https://meoviet.vn/icon.svg',
      },
    },
    inLanguage: 'vi-VN',
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

interface BreadcrumbItem {
  name: string;
  url: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

interface FAQItemLd {
  question: string;
  answerText: string;
}

export function FAQJsonLd({ faqs }: { faqs: FAQItemLd[] }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answerText,
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
