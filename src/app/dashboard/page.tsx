'use client'

import { useState } from 'react'
import { Power, Settings, User, Shield, Wifi, Smartphone } from 'lucide-react'

export default function Dashboard() {
  const [isConnected, setIsConnected] = useState(false)

  const handleConnect = () => {
    setIsConnected(!isConnected)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Wifi className="w-8 h-8 text-blue-600" />
              <span className="ml-2 text-xl font-bold text-gray-900">Home VPN</span>
            </div>
            <div className="flex items-center space-x-4">
              <User className="w-6 h-6 text-gray-600" />
              <Settings className="w-6 h-6 text-gray-600" />
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Status Card */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Shield className={`w-8 h-8 ${isConnected ? 'text-green-600' : 'text-red-600'}`} />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Status da Conexão
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        {isConnected ? 'Conectado' : 'Desconectado'}
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Connect Button Card */}
            <div className="bg-white overflow-hidden shadow rounded-lg col-span-1 md:col-span-2">
              <div className="p-5">
                <div className="flex items-center justify-center h-32">
                  <button
                    onClick={handleConnect}
                    className={`flex items-center px-8 py-4 rounded-lg text-white font-bold text-lg transition-colors ${
                      isConnected
                        ? 'bg-red-600 hover:bg-red-700'
                        : 'bg-green-600 hover:bg-green-700'
                    }`}
                  >
                    <Power className="w-6 h-6 mr-2" />
                    {isConnected ? 'Desconectar' : 'Conectar'}
                  </button>
                </div>
              </div>
            </div>

            {/* Device Info */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Smartphone className="w-8 h-8 text-blue-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Dispositivo Atual
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        iPhone 13
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Network Info */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Wifi className="w-8 h-8 text-green-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Rede Doméstica
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        Casa - 192.168.1.1
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Status */}
            <div className="bg-white overflow-hidden shadow rounded-lg">
              <div className="p-5">
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <Shield className="w-8 h-8 text-purple-600" />
                  </div>
                  <div className="ml-5 w-0 flex-1">
                    <dl>
                      <dt className="text-sm font-medium text-gray-500 truncate">
                        Segurança
                      </dt>
                      <dd className="text-lg font-medium text-gray-900">
                        AES-256 Ativo
                      </dd>
                    </dl>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Instructions */}
          <div className="mt-8 bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Como Configurar sua VPN Doméstica
              </h3>
              <div className="prose prose-sm max-w-none">
                <ol className="list-decimal list-inside space-y-2">
                  <li>Instale o WireGuard no seu roteador (ou use um Raspberry Pi como servidor VPN)</li>
                  <li>Gere chaves públicas e privadas para seu dispositivo</li>
                  <li>Configure o servidor VPN com as regras de firewall apropriadas</li>
                  <li>Importe a configuração no aplicativo móvel</li>
                  <li>Teste a conexão em uma rede externa</li>
                </ol>
                <p className="mt-4 text-sm text-gray-600">
                  <strong>Nota:</strong> Para máxima segurança, use sempre as últimas versões do software e mantenha suas chaves privadas seguras.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}