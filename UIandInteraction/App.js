import { StatusBar } from 'expo-status-bar';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import Flex from './Flex1'; 
import FlexDirection from './FlexDirection'; 
import DirectionLayout from './LayoutDirection';
import JustifyContentBasics from './JustifyContent1';
import AlignItemsLayout from './AlignItems1';
import AlignSelfLayout from './AlignSelf1';
import AlignContentLayout from'./AlignContent1';
import FlexWrapLayout from './FlexWrap1';
import FlexBasis from './FlexBasis1';
import RowGapAndColumnGap from './RowGap';
import PositionLayout from './Position1';
import WidthHeightBasics from './WidthHeights';



export default function App() {
  return (
    <ScrollView>
      <View style={{height: 600}}>
        <Flex />
        </View>
        <View style={{height: 600}}>
        <FlexDirection />
        </View>
        <View style={{height: 600}}>
        <DirectionLayout />
        </View>
        <View stlye={{height: 600}}>
        <JustifyContentBasics />
        </View>
        <View stlye={{height: 600}}>
        <JustifyContentBasics />
        </View>
        <View stlye={{height: 600}}>
        <AlignItemsLayout />
        </View>
        <View stlye={{height: 600}}>
        <AlignSelfLayout />
        </View>
        <View stlye={{height: 600}}>
        <AlignSelfLayout />
        </View>
        <View stlye={{height: 600}}>
        <AlignContentLayout />
        </View>
        <View stlye={{height: 600}}>
        <AlignContentLayout />
        </View>
        <View stlye={{height: 600}}>
        <FlexWrapLayout />
        </View>
        <View stlye={{height: 600}}>
        <FlexBasis />
        </View>
        <View stlye={{height: 600}}>
        <RowGapAndColumnGap />
        </View>
        <View stlye={{height: 600}}>
        <PositionLayout />
        </View>
        <View style={{height: 600}}>
          <WidthHeightBasics />
        </View>

    </ScrollView>
  );
}

