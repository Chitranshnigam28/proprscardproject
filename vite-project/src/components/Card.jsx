
import {Bookmark} from 'lucide-react'

const Card = ({jobOpening}) => {
  console.log(jobOpening)
  return (
    
        <div className="card">
          <div className="top">
            <img src={jobOpening.brandLogo} alt="Brand Logo" />
            <button className='savebtn'><Bookmark size={20} id='bookmark'/></button>
          </div>
          <div className="center">
            <h3>{jobOpening.company} <span>{jobOpening.datePosted}</span></h3>
            <h2>{jobOpening.post}</h2>
            <div className='tag'>
              <h4>{jobOpening.tag1}</h4>
              <h4>{jobOpening.tag2}</h4>
            </div>
          </div>
          <div className="bottom">
            <div>
                <h3>{jobOpening.pay}</h3>
                <p>{jobOpening.location}</p>
            </div>
              <button>Apply Now</button>
          </div>
        </div>
      
  )
}

export default Card