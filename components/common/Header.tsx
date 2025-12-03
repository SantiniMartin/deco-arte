import Link from "next/link";
import Image from "next/image";

export default function Header(){
  return (
    <header className='w-full p-4 h-[70px] flex justify-between items-center bg-[#D0C6B3] text-[#21190a]'>
      <section className="flex items-center gap-2">
        <Image
          src="/logo.png"
          alt="Deco Arte Logo"
          width={50}
          height={50}
        />
        <h1>Deco Arte</h1>
      </section>
      
      <nav className="flex gap-4">
        <Link href="/">Inicio</Link>
        <Link href="/products">Productos</Link>
        <Link href="/about_me">Sobre Nosotros</Link>
      </nav>
      <section className="flex items-center gap-3 pr-2">
        <Link href="/login">Iniciar sesión</Link>
        <Link href="/register">Registrarse</Link>
      </section>
    </header>
  );
}