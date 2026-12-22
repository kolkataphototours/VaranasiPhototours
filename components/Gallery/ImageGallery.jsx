import React, { useState, useEffect } from 'react'
import PostCardNormal from './PostCardNormal';

const ImageGallery = ({ imageList, handleImageClick, name = 'Gallery' }) => {

  const [windowSize, setWindowSize] = useState({
    width: undefined,
    height: undefined,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener('resize', handleResize);

    handleResize();

    return () => window.removeEventListener('resize', handleResize);
  }, []);


  // The layout needs the window width, which is unknown until the page is in the browser.
  if (!windowSize.width) return null;

  var bigHeight = (windowSize.width * 2) / 3.17;
  var fixedWidth = windowSize.width;

  const combinePosts = (postsList) => {
    const finalList = [];
    for (var i = 0; i < postsList?.length; i += 6) {
      finalList.push(
        <div key={`${i}-a`} style={{ display: 'flex', flexDirection: "row" }}>
          <PostCardNormal
            name={name}
            handleImageClick={handleImageClick}
            postInfo={postsList[i]}
            fixedWidth={fixedWidth / 1.5}
            fixedHeight={bigHeight / 1.8}
          />
          <div>
            {postsList[i + 1] ? (
              <PostCardNormal
                name={name}
            handleImageClick={handleImageClick}
                postInfo={postsList[i + 1]}
                fixedWidth={fixedWidth / 2}
                fixedHeight={bigHeight / 3.6}
              />
            ) : null}
            {postsList[i + 2] ? (
              <PostCardNormal
                name={name}
            handleImageClick={handleImageClick}
                postInfo={postsList[i + 2]}
                fixedWidth={fixedWidth / 2}
                fixedHeight={bigHeight / 3.6}
              />
            ) : null}
          </div>
        </div>
      );
      finalList.push(
        <div key={`${i}-b`} style={{ display: 'flex', flexDirection: "row" }}>
          <div>
            {postsList[i + 3] ? (
              <PostCardNormal
                name={name}
            handleImageClick={handleImageClick}
                postInfo={postsList[i + 3]}
                fixedWidth={fixedWidth / 2}
                fixedHeight={bigHeight / 3.6}
              />
            ) : null}
            {postsList[i + 4] ? (
              <PostCardNormal
                name={name}
            handleImageClick={handleImageClick} 
                postInfo={postsList[i + 4]}
                fixedWidth={fixedWidth / 2}
                fixedHeight={bigHeight / 3.6}
              />
            ) : null}
          </div>
          {postsList[i + 5] ? (
            <PostCardNormal
              name={name}
            handleImageClick={handleImageClick}
              postInfo={postsList[i + 5]}
              fixedWidth={fixedWidth / 1.5}
              fixedHeight={bigHeight / 1.8}
            />
          ) : null}
        </div>
      );
    }
    return finalList;
  };

  const combineImageList = combinePosts(imageList)


  return (
    <div>{combineImageList.map((item) => (item))}</div>
  )
}

export default ImageGallery