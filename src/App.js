import './styles.css'
import { useState } from 'react'

import noCharacter from './utilities/noCharacter'
import Character from './components/Character'
import StatusBars from './components/StatusBars'
import Options from './components/Options'
import Button from './components/Button'
import attackOptionsList from './data/attackOptionsList'
import namesList from './data/namesList'

/* 
Challenge
Bu video oyunu karakter yaratıcısının bir başlangıç karakterine ihtiyacı var. Göreviniz aşağıdakileri yaparak bir tane oluşturmak: 
characterData adında bir state ve setCharacterData adında bir state ayarlama fonksiyonu tanımlayın. 
İlk characterData state değerinin aşağıdaki özelliklere ve değerlere sahip bir nesne olmasını sağlayın.
hat: true ya da false, shield: true ya da false, weapon: "sword" (kılıç) veya "staff" (asa) string
name: karakterin ismi, stats: Üç özelliğe sahip bir nesne hp: x**, mp: y, strength: z 
attackOptions: 6 tane stringten oluşan bir dizi saldırı adlarını içeren
Kendi karakter adınızı ve saldırı seçeneklerinizi yazabilir veya içeri aktarılmış olan namesList ve attackOptionsList kullanabilirsiniz.
stats için x, y ve z;  0 ile 100 (dahil) arasında herhangi bir sayı olmalıdır.
Kodunuzu çalıştırdığınızda karakterinizin belirttiğiniz özellik değerleriyle ekranda göründüğünü görmelisiniz. 
Kodunuzu, characterData özellik değerlerinden bazılarını manuel olarak değiştirerek ve doğru sonuçları alıp almadığınızı görerek test etmelisiniz. 
Ayrıca, state ayarlama fonksiyonunu kullanarak değerleri rastgele değiştirecek olan "Değiştir" butonuna da tıklamalısınız.
*/

export default function App() {   
  const [characterData, setCharacterData] = useState({
    hat: true,
    shield: true,
    weapon: "sword",
    name: "garahan",
    stats: { hp: 40, mp: 52, strength: 77 },
    attackOptions: [
      attackOptionsList[1],
      attackOptionsList[10],
      attackOptionsList[13],
      attackOptionsList[17],
      attackOptionsList[24],
      attackOptionsList[38],
    ],
  });  

  let dataToUse, functionToUse

  if (typeof characterData !== 'undefined') {
    dataToUse = characterData
  } else {
    dataToUse = noCharacter.noData
  }

  if (typeof setCharacterData !== 'undefined') {
    functionToUse = setCharacterData
  } else {
    functionToUse = noCharacter.noFunction
  }

  return (
    <div className='wrapper'>
      <StatusBars characterData={dataToUse} />

      <Character characterData={dataToUse} />

      <Options characterData={dataToUse} />

      <Button setCharacterData={functionToUse} />
    </div>
  )
}
