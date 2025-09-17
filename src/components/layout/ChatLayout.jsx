export default function ChatLayout({ header, children, footer }) {
  return (
    <div className="container">
      <div className="card">
        {header}
        <div className="content">{children}</div>
        {footer}
      </div>
    </div>
  );
}
