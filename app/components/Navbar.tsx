import Link from "next/link"
import Image from "next/image"
const Navbar = () => {
  return (
    <header>
     <nav>
        <Link href="/">
        <Image  src="/icons/logo.png" alt="logo" width={24} height={24} />
<p>Dev Event</p>

        </Link>
        <ul>
          <Link href="/">Home</Link>  
            <Link href="/">Event</Link>  
              <Link href="/">Email</Link>  
                <Link href="/">About</Link>  
        </ul>
        </nav>   
    </header>
  )
}

export default Navbar
