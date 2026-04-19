import Link from "next/link"
import Image from "next/image"
import { Calendar, MapPin, Clock } from "lucide-react"

interface Props {
  id: string
  title: string
  image: string
  date: string
  time: string
  location: string
  category: string
  price: string
}

const Event = ({ id, title, image, date, time, location, category, price }: Props) => {
  return (
    <Link href={`/event/${id}`} id="event-card">
      <Image
        src={image}
        alt={title}
        width={410}
        height={300}
        className="poster"
      />
      <div className="flex items-center justify-between mt-2">
        <p className="title">{title}</p>
        <span className="pill">{category}</span>
      </div>
      <div className="datetime">
        <div>
          <Calendar size={14} />
          <p>{date}</p>
        </div>
        <div>
          <Clock size={14} />
          <p>{time}</p>
        </div>
        <div>
          <MapPin size={14} />
          <p>{location}</p>
        </div>
      </div>
      <p className="text-primary font-semibold mt-1">{price}</p>
    </Link>
  )
}

export default Event