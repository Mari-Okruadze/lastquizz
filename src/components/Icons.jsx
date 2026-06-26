import React from "react";

export const MovieIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M10.173 1.5H1.827A.327.327 0 001.5 1.827v8.346c0 .18.147.327.327.327h8.346a.327.327 0 00.327-.327V1.827A.327.327 0 0010.173 1.5zM9.5 9.5h-7V2.5h7v7z" fill="currentColor" />
    <path d="M3.5 3.5h1v1h-1zM5.5 3.5h1v1h-1zM7.5 3.5h1v1h-1zM3.5 5.5h1v1h-1zM5.5 5.5h1v1h-1zM7.5 5.5h1v1h-1zM3.5 7.5h1v1h-1zM5.5 7.5h1v1h-1zM7.5 7.5h1v1h-1z" fill="currentColor" />
  </svg>
);

export const TVIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
    <path d="M10 2H2a.5.5 0 00-.5.5v7a.5.5 0 00.5.5h8a.5.5 0 00.5-.5v-7A.5.5 0 0010 2zM9.5 9h-7V3h7v6z" fill="currentColor" />
    <path d="M4 1l2 1.5L8 1" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export const BookmarkIcon = ({ filled }) => (
  <svg width="12" height="14" viewBox="0 0 12 14" fill="none">
    <path d="M10.5 1H1.5a.5.5 0 00-.5.5v12l5-3 5 3V1.5a.5.5 0 00-.5-.5z" fill={filled ? "white" : "none"} stroke="white" strokeWidth="1.5" />
  </svg>
);

export const SearchIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
    <path d="M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.35-4.35" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const HomeIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M1 7.5L10 1l9 6.5V19H13v-5H7v5H1V7.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);

export const FilmsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="1" y="3" width="18" height="14" rx="1" stroke="currentColor" strokeWidth="1.8" />
    <path d="M4 3v14M16 3v14M1 7h3M16 7h3M1 13h3M16 13h3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const SeriesIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <rect x="1" y="4" width="18" height="12" rx="1" stroke="currentColor" strokeWidth="1.8" />
    <path d="M6 1l4 3 4-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M6 17l4 2 4-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
  </svg>
);

export const SavedIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
    <path d="M4 1h12a1 1 0 011 1v17l-7-4-7 4V2a1 1 0 011-1z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
  </svg>
);