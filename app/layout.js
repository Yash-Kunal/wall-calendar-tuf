import './globals.css';

export const metadata = {
  title: 'Interactive Wall Calendar',
  description: 'Interactive calendar component inspired by a physical wall calendar.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
