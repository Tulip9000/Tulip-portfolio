import {motion} from 'framer-motion';
import {styles} from '../styles';
import { SectionWrapper } from '../hoc';
import { fadeIn, textVariant } from '../utils/motion';
import { degrees } from '../constants';



const EducationCard=({index, degree, name, university, location, date, image})=>(
  <motion.div variants={fadeIn("", "spring", index*0.5,0.75)}
    className='flex-1 min-w-[300px] sm:min-w-[400px] max-w-[500px] p-6 bg-black-200 rounded-3xl flex flex-col justify-between shadow-lg hover:shadow-2xl transition duration-300'
  >


    <div className='flex flex-col gap-1'>
      <p className='text-white font-bold text-lg'>{degree}</p>
      <p className='text-secondary text-sm'>{name}</p>
      <p className='text-secondary text-xs italic'>{date}</p>
    </div>
    
    <div className='relative w-full h-[180px] my-4 rounded-xl overflow-hidden bg-white'>
          <img
            src={image}
            alt={name}
            className='w-full h-full object-cover'
          />
    </div>
    <div className='flex flex-col gap-1 mt-auto'>
      <p className='text-white font-semibold'>{university}</p>
      <p className='text-secondary text-sm italic'>{location}</p>
    </div>


  </motion.div>
)
const Education = () => {
  return (
    <div className='mt-12 bg-black-100 rounded-[20px]'>
      <div className={`${styles.padding} bg-tertiary rounded-2xl min-h-[300px]`}>
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Some background</p>
          <h2 className={styles.sectionHeadText}>Education.</h2>
        </motion.div>
        <div className={`${styles.paddingX} mt-20 pb-14 flex flex-wrap gap-7 justify-center`}>
          {degrees.map((degree,index)=>(
            <EducationCard
              key={degree.name}
              index={index}
              {...degree}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

export default SectionWrapper(Education, "education");