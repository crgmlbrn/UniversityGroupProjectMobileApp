import React, {useState} from "react";
import { View, Text, Button } from "react-native";
import ShowTemplateCards from "../components/ViewTemplateCards";
import PersonalTrainerList from "../components/PersonalTrainerList";

const TemplateScreen = () => {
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
    {showCards ? <ShowTemplateCards /> : <PersonalTrainerList />}
    
  </View>
)
}

export default TemplateScreen;