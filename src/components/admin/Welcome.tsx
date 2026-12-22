/** Shown at the top of the editor's home screen. */
export function Welcome() {
  return (
    <div style={{ border: "1px solid var(--theme-elevation-150)", borderRadius: 8, padding: "20px 24px", marginBottom: 24, background: "var(--theme-elevation-50)" }}>
      <h2 style={{ marginTop: 0 }}>Your website editor</h2>
      <ol style={{ margin: 0, paddingLeft: 20, lineHeight: 1.7 }}>
        <li>Open <b>Pages</b>, <b>Machines</b>, <b>Homepage</b>, <b>Homepage banner</b>, <b>Rebuilds overview page</b> or <b>Menu</b> and click what you want to change.</li>
        <li>Your changes save as you type, and visitors don&apos;t see them yet. Use <b>Live Preview</b> to see the page next to the form.</li>
        <li>Press <b>Publish changes</b> to put them on the website.</li>
      </ol>
      <p style={{ margin: "12px 0 0" }}><b>Quote requests</b> holds everything sent from the website&apos;s &quot;Get a quote&quot; form.</p>
    </div>
  );
}
