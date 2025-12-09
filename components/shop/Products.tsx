import React from 'react'
import { Pressable } from 'react-native'
import { VStack } from '../ui/vstack';
import { Image } from 'expo-image';


interface UserType {
    id : number;
}

type ProductsType = {
    id : number;
    categories_id : number;
    brand : string;
    title : string;
    star : number;
    quantity : number;
    image : any;
    price : number;
    users : UserType[];

}
const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';


const Products = ({id,categories_id,brand,title,star,quantity,image,price,users}: ProductsType) => {
  return (
   <Pressable className='flex-1'>
     <VStack >
<Image style={{width:200,height:200 ,}}
        source={image}
        placeholder={{ blurhash }}
        contentFit="cover"
        transition={1000}
      />
     </VStack>
   </Pressable>
  )
}

export default Products