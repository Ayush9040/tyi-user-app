import React from 'react'
import './style.scss'
import CommonBanner from '../Common-banner'
import InnerNavComponent from '../InnerNavComponent'
import baseDomain from '../../assets/images/imageAsset'
import { useState } from 'react'
import { locateData } from './locate'
import { useEffect } from 'react'
import { locateAsset } from '../../assets/images/imageAsset'
import { useNavigate, useLocation } from 'react-router-dom'
import { Helmet } from 'react-helmet'
import metaDataObj from '../../../../Constants/metaData.json'
import { handleCTLocateUsDetails } from '../../../../CleverTap/buttonClicked'
import Footer from '../Footer'


const LocateUs = () => {

  const location = useLocation()

  const Locate = {
    title: 'Locate Us',
    color: 'white',
    menuColor: 'white',
    menuItems: [],
  }

  const [bold, setBold] = useState('India')
  const [country, setCountry] = useState({})
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    setCountry(locateData.find((item) => item.country === bold))
    setSearchText(''); // Clear search when country changes
  }, [bold])

  const navigate = useNavigate()

  return (
    <>
      {metaDataObj[location.pathname] &&
        <Helmet
          title={metaDataObj[location.pathname || '']?.title || ''}
        />}
      <div className="locate_us_main">
        <div className='contact_header'>

          <InnerNavComponent abc={Locate} />

          <div className='banner-text'>
            <div className='banner-heading'>
              Locate Us
            </div>
            <p className='description'>Established in 1918 by Shri Yogendra Ji, The Yoga Institute is the world&lsquo;s oldest government recognised Yoga Centre. Find your nearest branch and begin your transformative journey with us.</p>
          </div>
          <div className="search-block">
            <div style={{
              padding: '15px 12px',
              border: '1px solid #D8E0DC',
              borderRadius: '6px',
              marginRight: '41px',
              width: '100%',
              maxWidth: '340px', backgroundColor: '#FBFBFB', display: 'flex', gap: '12px'
            }}>
              <span><svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9.16667 15.8333C12.8486 15.8333 15.8333 12.8486 15.8333 9.16667C15.8333 5.48477 12.8486 2.5 9.16667 2.5C5.48477 2.5 2.5 5.48477 2.5 9.16667C2.5 12.8486 5.48477 15.8333 9.16667 15.8333Z" stroke="#9CA3AF" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
                <path d="M17.5003 17.5L13.917 13.9167" stroke="#9CA3AF" stroke-width="1.66667" stroke-linecap="round" stroke-linejoin="round" />
              </svg></span>
              <input
                type="text"
                placeholder="Search by city, state, or branch name..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                style={{ outline: 'none', border: 'none', width: '100%' }}

              />
            </div>
            <div className='available-text'>Available Countries: </div>
            <div className='country-list'>
              <div
                className={bold === 'India' && 'active-country'}
                onClick={() => {
                  setBold('India')
                }}>India</div>
              <div
                className={bold === 'France' && 'active-country'}
                onClick={() => {
                  setBold('France')
                }}>France</div>
              <div
                className={bold === 'Hong Kong' && 'active-country'}
                onClick={() => {
                  setBold('Hong Kong')
                }}>Hong Kong</div>
              <div
                className={bold === 'U.A.E.' && 'active-country'}
                onClick={() => {
                  setBold('U.A.E.')
                }}>U.A.E.</div>
            </div>
          </div>
        </div>

        <div className='head-quarters-head'>TYI - Head Quarters</div>

        <div className="locate_container">
          <img src="/images/logo-grad-left.png" className='corner-image' alt="" style={{ position: 'absolute', left: 0, top: '40px' }} />
          <img src="/images/logo-grad-right.png" className='corner-image' alt="" style={{ position: 'absolute', right: 0, top: '40px' }} />

          <div className="locate_country">
            <div className='head-quarters-container'>
              <img src="/images/head-quarters.webp" className='banner' alt="" />
              {/* <a href={country?.website}>
                <div className="locate_flag">
                  <img src={country?.flag} alt="flag" />
                </div>
              </a> */}
              <div className="locate_address">
                <div className="locate_add">{country?.add}</div>
                <div className="locate_subadd"> {country?.subAdd}</div>
                <a className="locate_subadd" href={`tel:${country?.mobile}`}>
                  {country?.mobile}
                </a>
                <a className="locate_subadd" href={`mailto:${country?.email}`}>
                  {country?.email}
                </a>
                <a href={country?.website}>
                  <div className='website-click'>
                    <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.03677 14.3333C11.7187 14.3333 14.7034 11.3485 14.7034 7.66666C14.7034 3.98476 11.7187 1 8.03677 1C4.35488 1 1.37012 3.98476 1.37012 7.66666C1.37012 11.3485 4.35488 14.3333 8.03677 14.3333Z" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M8.03678 1C6.32494 2.79743 5.37012 5.18449 5.37012 7.66666C5.37012 10.1488 6.32494 12.5359 8.03678 14.3333C9.74862 12.5359 10.7034 10.1488 10.7034 7.66666C10.7034 5.18449 9.74862 2.79743 8.03678 1Z" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                      <path d="M1.37012 8H14.7034" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                    </svg>
                    Visit Website
                  </div></a>
              </div>
            </div>
          </div>
          {country?.branches?.length > 0 &&
            <div style={{ textAlign: 'center', fontWeight: '500', fontSize: '24px', marginBottom: '24px' }}>All Branches</div>}
          <div className="locate_sub_address_container">
            <div className="locate_container">
              {country?.branches
                ?.filter((item) => {//search function 
                  const search = searchText.toLowerCase();
                  return (
                    item?.state?.toLowerCase().includes(search) ||
                    item?.notstate?.toLowerCase().includes(search)
                  );
                })
                ?.map((items, index) => {
                  // console.log('items details : ', items);
                  return (
                    <div className="sub_state" key={index}>
                      <div className='bold_state_parent'>
                        <img src="/icons/contact-us-overlay.png" alt="" style={{ position: 'absolute', top: 0, left: 0 }} />
                        <div className="bold_state">{items?.state}</div>
                        <img src="/icons/contact-us-loc.svg" alt="" />
                      </div>
                      {items?.notstate &&
                        <div className="not_bold"><img src="/icons/contact-us-location.svg" alt="" /><div>{items?.notstate}</div></div>}
                      <div className="not_bold">
                        <img src="/icons/contact-us-phn.svg" alt="" />
                        <div style={{ marginTop: '3px' }}>
                          {
                            //-----------------------------------------Old code here----------------------------------------------
                            // items?.phone?.map((number, i) => i === 0 ? <a href={`tel:${number}`}>{number}</a> : <>,&nbsp;<a href={`tel:${number}`}>{number}</a></>)

                            //Added key to the phone number items to avoid confusing eslint
                            items?.phone?.map((number, i) => {
                              const key = `phone-link-${i}`
                              const link = (
                                <a href={`tel:${number}`} key={key}>
                                  {number}
                                </a>
                              )
                              return i === 0 ? (
                                link
                              ) : (
                                <React.Fragment key={key}>
                                  ,&nbsp;{link}
                                </React.Fragment>
                              )
                            })
                          }</div>
                      </div>
                      {items?.email &&
                        <div className="not_bold">
                          <img src="/icons/contact-us-email.svg" alt="" />
                          <div>
                            <a href={`mailto:${items?.email}`} style={{ position: 'relative', top: '-3px' }}>
                              {items?.email}
                            </a></div>
                        </div>}
                      <div style={{ borderBottom: '1px solid #CED0D3', margin: '20px 20px 0 20px' }}></div>
                      <div className="not_bold">
                        {/* {' '}
                      <a className="website" href={items?.website}>
                        {' '}
                        {items?.website}
                      </a> */}
                        <div style={{ width: '100%' }}>
                          {items?.url !== '' ? (
                            items?.toRedirect ? (
                              <a
                                href={`${items?.url}`}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <div className="country-details-btn" onClick={() => handleCTLocateUsDetails({
                                  instituteName: items?.state,
                                  address: items?.notstate,
                                  phoneNumber: items?.phone[0],
                                  websiteLink: items?.url,
                                  emailAddress: items?.email
                                })}>
                                  <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.03677 14.3333C11.7187 14.3333 14.7034 11.3485 14.7034 7.66666C14.7034 3.98476 11.7187 1 8.03677 1C4.35488 1 1.37012 3.98476 1.37012 7.66666C1.37012 11.3485 4.35488 14.3333 8.03677 14.3333Z" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M8.03678 1C6.32494 2.79743 5.37012 5.18449 5.37012 7.66666C5.37012 10.1488 6.32494 12.5359 8.03678 14.3333C9.74862 12.5359 10.7034 10.1488 10.7034 7.66666C10.7034 5.18449 9.74862 2.79743 8.03678 1Z" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                                    <path d="M1.37012 8H14.7034" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                                  </svg>  Visit Website
                                </div>

                              </a>
                            ) : (
                              <div
                                className="country-details-btn"
                                onClick={() => {

                                  handleCTLocateUsDetails({
                                    instituteName: items?.state,
                                    address: items?.notstate,
                                    phoneNumber: items?.phone[0],
                                    websiteLink: items?.url,
                                    emailAddress: items?.email
                                  })

                                  navigate(`/${items?.url}`)
                                }}
                              >
                                <svg width="16" height="15" viewBox="0 0 16 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path d="M8.03677 14.3333C11.7187 14.3333 14.7034 11.3485 14.7034 7.66666C14.7034 3.98476 11.7187 1 8.03677 1C4.35488 1 1.37012 3.98476 1.37012 7.66666C1.37012 11.3485 4.35488 14.3333 8.03677 14.3333Z" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                                  <path d="M8.03678 1C6.32494 2.79743 5.37012 5.18449 5.37012 7.66666C5.37012 10.1488 6.32494 12.5359 8.03678 14.3333C9.74862 12.5359 10.7034 10.1488 10.7034 7.66666C10.7034 5.18449 9.74862 2.79743 8.03678 1Z" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                                  <path d="M1.37012 8H14.7034" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round" />
                                </svg>  Visit Website
                              </div>
                            )
                          ) : null}
                        </div>
                      </div>
                    </div>
                  )
                })}
            </div>
          </div>
        </div>
        <div style={{ marginTop: '40px' }}></div>
        <Footer />
      </div>
    </>
  )
}

export default LocateUs
