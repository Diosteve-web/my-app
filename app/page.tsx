import Button from './components/Button'
import Event from './components/Event'
import { events } from '@/lib/constants/events'

const page = () => {
  return (
    <div>
      <div className='flex flex-col items-center text-center mt-16'>
        <p className='text-sm uppercase tracking-widest text-light-200 mb-4'>
          OAU Developer Student Club
        </p>
        <h1 className='text-center max-w-3xl'>
          The Google Hub for <br /> Student Developers at OAU
        </h1>
        <p className='text-center mt-5 text-light-200 max-w-xl'>
          Welcome to the Google Hub for student developers at OAU — build, learn, and grow with a community of makers.
        </p>
        <Button />
      </div>

      <div className='mt-20 space-y-7'>
        <h3>Featured Events</h3>
        <div className='events'>
          {events.map((event) => (
            <Event key={event.id} {...event} />
          ))}
        </div>
      </div>
    </div>
  )
}

export default page