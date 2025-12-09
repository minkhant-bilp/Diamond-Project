import React from 'react'
import { Pressable} from 'react-native';
import { Image } from 'expo-image';

import { HStack } from '@/components/ui/hstack';



const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';

  type CategoryProps = {
    id: number;
    image: any;
    name : string;
    select : number;
    onSelect : (id:number) => void;

  }

const Category = ({id,image,name,select,onSelect} : CategoryProps) => {
  return (
    
    <Pressable  className='flex-1'>
       <HStack>
      
        <HStack className='px-2 mt-8 '>
            
            <Image style={[{width:"100%",aspectRatio:2/3,borderRadius:15,marginRight:15
        },select===id &&{borderColor:"red",borderWidth:2} ]}
        source={image}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={1000}
      />
      </HStack>
       
    
      
       </HStack>
    
      </Pressable>
    
  )
}

export default Category;