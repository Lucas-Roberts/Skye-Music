import { client } from '../lib/sanityClient'

export async function getSongs() {
  return client.fetch(`*[_type == "song" && defined(audioFile.asset)] | order(releaseDate desc){
    _id,
    title,
    artist,
    releaseDate,
    audioFile{
      asset->{
        url
      }
    }
  }`)
}
