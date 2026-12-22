import React from 'react'
import bg from '../../../components/Reviews/assets/bg.jpg'
import Image from 'next/image'
import Link from 'next/link'
import { getReview } from '@/data/reviews'


const Peoples = ({ params }) => {
    const review = getReview(params.id);

    return (
        <div className=''>
            <div className=' flex flex-col ' >
                <div className='flex flex-col   justify-center items-center   h-2/3' >
                    <Image className=' object-cover   w-screen ' src={bg} alt='' sizes='100vw' priority style={{height:"450px"}} />
                    <div className=' absolute  flex flex-col gap-2 items-center h-fit'>
                        <Image className='h-20  w-20 lg:h-28 ml-2 lg:w-28 rounded-full cover' src={require(`../../../public/images/reviews/profile-image/${review.profilePic}.jpg`)} alt={review.name} width={200} height={200} />
                        <h1 className='text-lg lg:text-xl text-white font-semibold font-sang  text-center '>{review.name}</h1>
                        <p className='lg:text-lg font-medium text-white font-sang'>{review.place}</p>

                        <div className=' relative  text-center    flex justify-center'>
                            {review.instagram && (
                                <Link className='text-3xl mr-4' target='_blank' href={review.instagram}>
                                    <i className="fab fa-instagram text-white"></i>
                                </Link>
                            )}
                            {review.facebook && (
                                <Link className='text-3xl mr-4 text-white' target='_blank' href={review.facebook}>
                                    <i className="fab fa-facebook"></i>
                                </Link>
                            )}

                        </div>
                    </div>
                </div>



            </div>
            <div className='my-12  flex flex-col items-center'>
                <div className='md:w-5/6 shadow-xl p-8  pb-16 border-b-2'>
                    <h2 className='text-3xl font-semibold mb-8 font-sang'>Review</h2>
                    <p className='text-xl  font-ste'>{review.feeling}</p>
                    <p className='text-end text-lg font-semibold font-sang mt-4'>{review.name}</p>
                </div>
                


                    {review.pics[0] && (
                        <div className=' flex flex-col pb-8 text-center items-center   '>
                            <h2 className='text-2xl lg:text-3xl font-sang mt-12 mb-4    '>Photographs by {review.name}</h2>
                            <div className='grid grid-cols-1  md:grid-cols-2 xl:grid-cols-3  gap-8 w-max lg:w-fit  justify-items-center lg:py-4 text-center'>


                                {review.pics.map((url, index) => (
                                    <Image className='h-48 w-72 rounded shadow-xl' src={require(`../../../components/Reviews/assets/${url}`)} key={index} alt={`Photograph by ${review.name}`} width={400} height={400} />
                                ))}



                            </div>
                        </div>
                    )
                    }

               
            </div>
        </div>
    )
}


export default Peoples
