import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Host on PDL',
  description: '',
  keywords: '',
};

export default function ContactUsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
