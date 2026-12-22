"use client"
import React, { useState } from 'react'
import Image from 'next/image';
import { locationImages } from '../../../components/Home/ImageData'
import { locations } from '@/data/home/content';
import ImageGallery from '@/components/Gallery/ImageGallery';

const Images = ({ params }) => {

  const [modalImage, setModalImage] = useState(null);
  const [show, setShow] = useState(false)
  const location = locations.find(({ slug }) => slug === params.images);
  const Images = locationImages[params.images];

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
      <Image height={1200} width={1200} className='h-5/6 object-cover' src={src} alt={`${location.name} in Varanasi, photo ${alt}`} />

    </div>
    );
  };


  return (
    <>
    <h1 className="sr-only">{location.name}, Varanasi</h1>
   {!show && <div className="flex justify-center lg:mx-96 image-gallery-desktop">
    <ImageGallery handleImageClick={handleImageClick} name={`${location.name} in Varanasi`} imageList={Images} />
    </div>}
    {!show && <div className="card-list">
    {Images.map((pic) => <div className="card cursor-pointer" key={pic.id} onClick={() => handleImageClick(pic)}>
    <Image
    className="card-image object-cover"
    alt={`${location.name} in Varanasi, photo ${pic.id}`}
    src={pic.src}
    width={500}
    height={500}
    ></Image>
    </div>)}
    </div> }
    {show && <ImageModal src={modalImage?.src} alt={modalImage?.id} onClose={closeModal} />}
    </>
  )
}

export default Images