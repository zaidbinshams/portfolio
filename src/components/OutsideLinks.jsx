// Links to my other pages. Websites open in a new tab, email doesn't.
export default function OutsideLinks({ items }) {
  return items.map(({ label, href }) => {
    const opensNewTab = !href.startsWith("mailto:");

    return (
      <a
        key={label}
        href={href}
        target={opensNewTab ? "_blank" : undefined}
        rel={opensNewTab ? "noreferrer" : undefined}
      >
        {label}
      </a>
    );
  });
}
