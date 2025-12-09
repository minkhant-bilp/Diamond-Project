import React from 'react';
import { View, TextInput, Text, TouchableOpacity, ImageBackground} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, ScanLine, Gift, Bell } from 'lucide-react-native'; // Icons

const HeaderComponent = () => {
  return (
    // Background Pattern (ပုံထဲကလို နောက်ခံ pattern ထည့်ချင်ရင် ImageBackground သုံးပါ)
    // လောလောဆယ် အနီးစပ်ဆုံး အရောင်ကို background color အနေနဲ့ သုံးပြထားပါတယ်
    <View className="bg-slate-700 pb-4 pt-4 px-4"> 
      
      <View className="flex-row items-center justify-between gap-3">
        
        {/* --- Search Bar Section --- */}
        <View className="flex-1 flex-row items-center bg-white rounded-full h-11 px-3 shadow-sm">
          {/* Search Icon */}
          <Search size={20} color="#6b7280" />
          
          {/* Text Input */}
          <TextInput 
            placeholder="Search products" 
            placeholderTextColor="#9ca3af"
            className="flex-1 ml-2 text-base text-gray-800 font-medium"
            // မြန်မာဖောင့် အဆင်ပြေအောင် platform ပေါ်မူတည်ပြီး padding ချိန်ညှိနိုင်သည်
            style={{ includeFontPadding: false }} 
          />
          
          {/* Scan Icon */}
          <TouchableOpacity>
            <ScanLine size={22} color="#007AFF" strokeWidth={2.5} />
          </TouchableOpacity>
        </View>

        {/* --- Right Icons Section --- */}
        <View className="flex-row items-center gap-4">
          
          {/* Gift Icon */}
          <TouchableOpacity>
            <Gift size={26} color="white" strokeWidth={1.5} />
          </TouchableOpacity>

          {/* Notification Icon with Badge */}
          <TouchableOpacity className="relative">
            <Bell size={26} color="white" strokeWidth={1.5} />
            
            {/* Red Badge 'N' */}
            <View className="absolute -top-1 -right-1 bg-red-600 rounded-full w-4 h-4 items-center justify-center border-2 border-slate-700">
              <Text className="text-white text-[8px] font-bold">N</Text>
            </View>
          </TouchableOpacity>

        </View>

      </View>
    </View>
  );
};

export default HeaderComponent;