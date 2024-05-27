import React, {useState} from "react";
import { View, Text, Button } from "react-native";
import ShowTemplateCards from "../../components/templates/ViewTemplateCards";
import PersonalTrainerList from "../../components/templates/PersonalTrainerList";
import { useNavigation } from '@react-navigation/native';

const TemplateScreen = () => {
  const navigation = useNavigation();
    const [showCards, setShowCards] = useState(true);

    return(
    <View>
    <View style={{ marginVertical: 10 }}>
      <Button
        title="Show Template Cards"
        onPress={() => setShowCards(true)}
      />
    </View>
    <View style={{ marginVertical: 10 }}>
      <Button
        title="Show Personal Trainer List"
        onPress={() => setShowCards(false)}
      />
    </View>
    {showCards ? <ShowTemplateCards /> : <PersonalTrainerList navigation={navigation}/>}
    
  </View>
)
}

export default TemplateScreen;