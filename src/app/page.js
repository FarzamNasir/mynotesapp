import Link from 'next/link';

export default function Home(){
  return (
  <div>
    <ul>
      <li><Link href="/my">My Home Page</Link></li>
      <li><Link href="/write">Write a note</Link></li>
      <li><Link href="/teacher">Secret Teacher Feed</Link></li>
      <li><Link href="/who-am-i">Who am I?</Link></li>
    </ul>
  </div>
  );
}