
import React from 'react';
import { TabletSvg } from './components/TabletSvg';

const App: React.FC = () => {
  return (
    <main className="min-h-screen w-full bg-gray-900 flex items-center justify-center p-4 selection:bg-blue-500/30">
      <div className="w-full max-w-lg lg:max-w-xl">
        <TabletSvg />
      </div>
    </main>
  );
};

export default App;
