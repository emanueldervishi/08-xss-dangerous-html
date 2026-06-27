type PageProps = {
  searchParams: Promise<{ html?: string }>;
};

export default async function Page({ searchParams }: PageProps) {
  const params = await searchParams;
  const html = params.html ?? "<strong>Try ?html=<script>alert(1)</script></strong>";

  return (
    <main style={{ fontFamily: "system-ui", padding: 48 }}>
      <h1>XSS Dangerous HTML</h1>
      <p>This page renders query-controlled HTML.</p>
      <section dangerouslySetInnerHTML={{ __html: html }} />
    </main>
  );
}
