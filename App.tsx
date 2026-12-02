import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { NovoHabitoScreen } from './src/Screens/NovoHabitoScreen';
import { DetalheHabitoScreen } from './src/Screens/DetalheHabitoScreen';

import type { DadosHabito, Habito } from './src/types';

export default function App() {
  const [tela, setTela] = useState<'novo' | 'detalhe'>('novo');
  const [habito, setHabito] = useState<Habito | null>(null);
  const [editando, setEditando] = useState(false);

  function salvar(dados: DadosHabito) {
    setHabito(editando && habito
      ? { ...habito, ...dados }
      : {
          id: Date.now().toString(),
          ...dados,
          criadoEm: new Date().toISOString(),
          sequencia: 0,
          totalConclusoes: 0,
        });
    setEditando(false);
    setTela('detalhe');
  }

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        {tela === 'detalhe' && habito ? (
          <DetalheHabitoScreen
            habito={habito}
            onVoltar={() => setTela('novo')}
            onEditar={() => {
              setEditando(true);
              setTela('novo');
            }}
            onExcluir={() => {
              setHabito(null);
              setEditando(false);
              setTela('novo');
            }}
          />
        ) : (
          <NovoHabitoScreen
            key={editando ? 'editar' : 'novo'}
            habitoInicial={editando ? habito : null}
            onSalvar={salvar}
            onVoltar={() => {
              setEditando(false);
              if (habito) setTela('detalhe');
            }}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
});
