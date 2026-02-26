```markdown
# FitnessTrackingModule

## Descrizione
Componente React riutilizzabile per il tracking delle performance sportive.

## Installazione
```bash
npm install fitness-tracking-module
```

## Utilizzo
```jsx
import FitnessTrackingModule from 'fitness-tracking-module';

function App() {
  const handleWorkoutAdd = (workout) => {
    console.log('Nuovo workout aggiunto:', workout);
  };

  return (
    <FitnessTrackingModule 
      initialWorkouts={[]}
      onWorkoutAdd={handleWorkoutAdd}
    />
  );
}
```

## Proprietà
- `initialWorkouts`: Array di workout iniziali
- `onWorkoutAdd`: Callback quando un workout viene aggiunto
- `onWorkoutDelete`: Callback quando un workout viene eliminato

## Funzionalità
- Aggiunta di nuovi workout
- Eliminazione di workout esistenti
- Calcolo del tempo totale di allenamento
```