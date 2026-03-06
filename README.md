# Redux State Management Boilerplate 🧠⚛️

Salam! Bu repository mənim **React** layihələrində mürəkkəb vəziyyət idarəetməsi (State Management) üçün **Redux** arxitekturasının təməl strukturunu qurduğum bir şablondur (boilerplate). Layihənin məqsədi Redux-un əsas fəlsəfəsini (Store, Reducers, Actions) dərk etmək və miqyaslana bilən (scalable) layihələr üçün təmiz fayl arxitekturası hazırlamaqdır.

## 🛠 Nələri öyrəndim və tətbiq etdim?

- **Redux Core Konseptləri:** Layihədə Redux-un 3 əsas sacayağını təmiz kod prinsipləri ilə qurdum:
  - **Store (`configureStore.js`):** Bütün tətbiqin qlobal datalarını özündə birləşdirən və idarə edən mərkəzi anbar (state tree).
  - **Actions (`productAction.js`, `categoryAction.js`):** Tətbiqdə baş verəcək hadisələri (məsələn: məhsul əlavə etmək, kateqoriya silmək) təsvir edən xüsusi funksiyalar (Action Creators) yazdım.
  - **Reducers (`productReducer.js`, `categoryReducer.js`):** Action-lardan gələn məlumatlara əsasən mövcud state-i yeniləyən (update edən) məntiq blokları yaratdım.
- **Fayl Arxitekturası:** Bütün məntiqi bir fayla yığmaq əvəzinə (Spaghetti code), hər bir əməliyyatı fərqli qovluqlara (`actions`, `reducers`, `store`) böldüm. Bu, sənaye standartlarına uyğun bir yanaşmadır.
- **Sınaq Modulu (`counter.js`):** Redux məntiqini daha mürəkkəb məhsul/kateqoriya əməliyyatlarına inteqrasiya etməzdən əvvəl işləmə mexanizmini sınaqdan keçirmək üçün sadə bir sayğac (counter) məntiqi qurdum.
- **React-Redux İnteqrasiyası:** Yaratdığım mərkəzi Store-u `main.jsx` faylı daxilində bütün React tətbiqinə təqdim etməyə (Provider) hazır vəziyyətə gətirdim.

## 📂 Layihənin Strukturu
- `src/tools/store/configureStore.js` - Redux Store-un yaradılması və çoxlu reducer-lərin (`combineReducers` vasitəsilə) birləşdirildiyi fayl.
- `src/tools/actions/` - Məhsullar və kateqoriyalar üçün istifadəçi hərəkətlərini təmsil edən Action-ların cəmləndiyi qovluq.
- `src/tools/reducers/` - State-in necə dəyişəcəyini müəyyən edən, switch-case məntiqli Reducer funksiyaları.
- `src/main.jsx` - Virtual DOM-un render edildiyi tətbiqin giriş nöqtəsi.

