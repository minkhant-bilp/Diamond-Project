import Category from '@/components/shop/Category'
import HeaderComponent from '@/components/shop/Header'
import { Text } from '@/components/ui/text'
import { VStack } from '@/components/ui/vstack'
import { categories } from '@/constants'
import React, { useState } from 'react'
import {FlashList} from '@shopify/flash-list'
import { FlatList, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

const Home = () => {
  const [select,setSelect]  = useState(1);

   const handleSelect = (id: number) => {
    setSelect(id);
  };

  return (
   <SafeAreaView className='flex-1 bg-slate-700'>
    <VStack>
   <HeaderComponent/>
   <Text size='3xl' className='mt-3 px-2'>𝐊 𝐍 𝐋 𝐆𝐚𝐦𝐞 𝐒𝐡𝐨𝐩</Text>
   <FlatList
   numColumns={2}
    data={categories}
    renderItem={({item}) => <Category{...item} select={select} onSelect ={handleSelect}/>}
    keyExtractor={(item) => item.id.toString()}
    showsVerticalScrollIndicator={false}
    contentContainerStyle={{paddingHorizontal:10,left:10}}
    />
    
   
   </VStack>
   </SafeAreaView>
  )
}

export default Home