const drawings = {
  arrow: <><path d="M3 12h17"/><path d="m14 6 6 6-6 6"/></>,
  diagonal: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  pin: <><path d="M20 10c0 5-8 10-8 10s-8-5-8-10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.4"/></>,
  sprig: <><path d="M5 20c5-4 7-8 9-14M10 15c-6 0-7-4-7-7 5 0 8 2 7 7Zm2-4c0-5 3-8 8-8 0 5-3 8-8 8Zm-2 6c1-4 5-5 10-4-2 4-5 5-10 4Z"/></>,
  hand: <><path d="M2 14h4l3-3h5a2 2 0 0 1 0 4h-3m5-1 4-2c2-1 3 1 1 2l-7 5H8l-3 2m7-14c-3-2-2-6 1-5l1 1 1-1c3-1 4 3 1 5l-2 2-2-2Z"/></>,
  gift: <><path d="M3 8h18v4H3zM5 12v8h14v-8M12 8v12"/><path d="M12 8H8.5C4 8 5 2 8.5 4c1.5 1 3.5 4 3.5 4Zm0 0h3.5C20 8 19 2 15.5 4 14 5 12 8 12 8Z"/></>,
  calendar: <><rect x="4" y="6" width="16" height="14" rx="1"/><path d="M4 10h16M8 3v5m8-5v5m-7 7h6"/></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  instagram: <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></>,
  facebook: <path d="M13 21v-8h3l.5-3H13V8c0-1 .5-1.5 1.7-1.5H17V3h-2.8C11.2 3 10 4.7 10 7.5V10H7v3h3v8"/>,
  tiktok: <path d="M14 3v13a4 4 0 1 1-4-4m4-9c.6 3.5 2.3 5.2 6 5.5"/>,
  whatsapp: <><path d="M20.7 11.8a8.7 8.7 0 0 1-12.8 7.7L4 20.6l1.1-3.8a8.7 8.7 0 1 1 15.6-5Z"/><path d="M9.1 7.8c-.6.1-1.2.8-1.2 1.8 0 2 2.9 5.2 5.9 5.8 1.2.3 2.2-.6 2.2-1.3 0-.4-1.8-1.4-2.1-1.3l-.9.8c-1.2-.5-2.2-1.6-2.8-2.7l.6-.7c.2-.3-.7-2.6-1.1-2.5Z"/></>,
};

export function Icon({ name, size = 24, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
      {drawings[name]}
    </svg>
  );
}

export function Rose({ className }) {
  return (
    <svg className={className} viewBox="0 0 100 142" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M52 62c-2 30-8 52-19 71m16-49c7-13 16-18 28-17-5 10-15 17-28 20m-5 14c-8-12-18-17-31-15 7 10 17 17 30 18m11-43c2 16 4 25 10 34"/>
      <path d="M51 61c-15-2-26-11-31-24-4-11-1-19 3-23 5 0 9 2 13 5C38 9 44 4 51 3c7 3 11 9 13 15 5-4 11-6 17-4 5 9 3 23-4 32-6 8-14 13-26 15Z"/>
      <path d="M22 17c18 7 26 21 29 44m29-45C65 24 54 39 51 61M36 19c5 1 11 5 15 12 3-7 7-11 13-13M28 45c5 2 14 3 20 3m28-8c-5 4-13 8-22 10m-13-28c3-5 6-8 10-10 4 3 7 6 8 10"/>
      <path d="M48 63c-7 2-12 1-16-3 5-3 11-3 17 1m4 1c6 2 11 1 16-4-6-2-11-1-16 3"/>
    </svg>
  );
}

export function Botanical({ className }) {
  return (
    <svg className={className} viewBox="0 0 240 288" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" strokeLinejoin="round">
      <g className="botanical-stems">
        <path pathLength="1" d="M190 278C158 232 161 174 132 126c-10-16-23-29-37-36"/>
        <path pathLength="1" d="M173 235c-24-6-57-31-71-61-8-17-21-29-36-34"/>
        <path pathLength="1" d="M162 204c8-31 26-52 34-81 4-13 3-28-1-41"/>
        <path pathLength="1" d="M149 159c2-17 8-31 18-42"/>
      </g>
      <g className="botanical-leaves">
        <path pathLength="1" d="M179 253c-21-21-44-28-65-21 18 13 39 26 65 21Zm-11-37c7-27 23-42 47-43-10 21-25 38-47 43Zm-14-33c-25-2-46-18-49-39 23 7 39 20 49 39Zm33-38c1-20-6-37-23-48-3 20 6 38 23 48Zm-72 51c-28 2-48-4-61-22 24-5 46 4 61 22Z"/>
        <path pathLength="1" d="M120 236c19 3 39 9 58 17m-9-38c14-14 26-26 39-35m-58 1c-13-12-26-22-39-31m74-9c-4-13-10-26-18-36m-58 89c-18-9-33-14-48-16"/>
      </g>
      <g className="botanical-flowers">
        <path pathLength="1" d="M95 92c-18 2-32-10-36-21C44 71 36 57 43 46c-3-11 5-21 16-21 5-13 21-17 32-7 12-9 26-4 32 8 13 0 21 9 20 20 10 9 7 25-6 30-10 13-23 18-42 16Z"/>
        <path pathLength="1" d="M94 88C81 76 70 65 69 51c-1-10 6-16 13-14 4-12 16-12 22-1 11 1 17 11 14 20-5 13-14 22-24 32Zm0 0c-3-16-5-32-12-51m12 51c5-17 8-34 10-52M60 72c10 2 16 6 26 14m45-16c-8 6-18 12-28 16M61 28c3 5 7 9 11 12m51-13c-3 4-6 8-10 12"/>
        <path pathLength="1" d="M67 139c-10 6-22 1-24-8-12-2-17-13-10-20-4-9 2-19 12-19 7-7 17-5 22 1 11 0 17 8 14 16 7 10 1 24-14 30Zm0 0c-14-11-21-25-22-39m22 39c6-13 2-30-10-39"/>
        <path pathLength="1" d="M194 82c-11-1-22-9-24-22-9-4-12-17-3-24 0-10 9-15 17-12 8-9 20-6 25 4 10 2 15 9 13 17 8 11-1 26-12 28-4 7-9 9-16 9Zm0 0c-8-13-13-25-10-42 2-8 11-9 16-3 6 5 9 19-6 45Zm-25-43c4 4 9 5 14 7m38 0c-5 3-10 5-15 5"/>
      </g>
      <g className="botanical-details">
        <path pathLength="1" d="M167 117c-4-10 0-21 10-25 1 12-2 20-10 25Z"/>
        <path pathLength="1" d="M28 81v11m-5-5h10m188 40v13m-6-6h12M145 19v11m-5-5h10"/>
        <circle cx="35" cy="149" r="1.4"/>
        <circle cx="209" cy="153" r="1.2"/>
        <circle cx="153" cy="37" r="1.6"/>
      </g>
    </svg>
  );
}
