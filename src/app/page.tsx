import Hero from '@/components/Hero'
import ParticipantCarousel from '@/components/ParticipantCarousel'
import Rules from '@/components/Rules'
import Gallery from '@/components/Gallery'
import Winners from '@/components/Winners'

export default function Home() {
  return (
    <>
      <Hero />
      <ParticipantCarousel />
      <Rules />
      <Gallery />
      <Winners />
    </>
  )
}
