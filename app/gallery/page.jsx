"use client"
import React,{useState} from 'react'
import { GalleryImages } from '@/components/Gallery/data'
import Image from 'next/image'
import ImageGallery from '@/components/Gallery/ImageGallery'


const Gallery = () => {


  const handleImageClick = (pic) => {
    window.scrollTo(0, 0);
    setModalImage(pic);
    setShow(true)
  };

  const closeModal = () => {
    setShow(false)
    window.scrollTo(0, 0);
  };

  const ImageModal = ({ src, alt, onClose }) => {
    return (<div
      style={{ display: show ? 'flex' : 'none' }}
      className='bg-white shadow-2xl h-[400px] md:h-[600px] w-5/6 md:w-1/2 mx-auto p-2 my-3 flex-col justify-center items-center'
    >
      <div className="text-2xl relative -right-[44%] -top-[4%] fa fa-close cursor-pointer" onClick={() => onClose()}></div>
      <Image height={1200} width={1200} className='h-5/6 object-cover' src={src} alt={`Gallery photo ${alt}`} />

    </div>
    );
  };

  const [modalImage, setModalImage] = useState(null);
  const [show, setShow] = useState(false)

  return (
    <>
      <h1 className="sr-only">Varanasi and India photo gallery</h1>
      {!show && <div className="flex justify-center  image-gallery-desktop">
        <ImageGallery handleImageClick={handleImageClick} name="Gallery" imageList={GalleryImages} />
      </div>}
      {!show && <div className="card-list">
        {GalleryImages.map((pic) => <div className="card cursor-pointer" key={pic.id} onClick={() => handleImageClick(pic)}>
          <Image
            className="card-image object-cover"
            alt={`Gallery photo ${pic.id}`}
            src={pic.src}
            width={500}
            height={500}
          ></Image>
        </div>)}
      </div>}
      {show && <ImageModal src={modalImage?.src} alt={modalImage?.id} onClose={closeModal} />}
    </>
  )
}

export default Gallery