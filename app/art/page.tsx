import { artData } from "../lib/art-imports"
import ImageGallery from "../ui/components/imageGallery"

export default function Page() {
  return (
    <main className="flex flex-1 gap-8 w-full max-w-7xl flex-col sm:px-10 ">
      <ImageGallery 
        images={artData.sort((a,b) => b.created.getTime() - a.created.getTime())} 
        targetHeight={240} 
        spacing = {10}
      />
    </main>
  )
}