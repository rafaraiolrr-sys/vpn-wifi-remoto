import Link from 'next/link'
import { Shield, Wifi, Smartphone, Zap } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Home VPN Access
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Acesse seu Wi-Fi doméstico remotamente com apenas um clique
          </p>
          <Link href="/dashboard" className="btn-primary text-lg px-8 py-3">
            Começar Agora
          </Link>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Shield className="w-12 h-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Criptografia Robusta</h3>
            <p className="text-gray-600">AES-256 e protocolos modernos para máxima segurança</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Zap className="w-12 h-12 text-green-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Um Clique</h3>
            <p className="text-gray-600">Conecte-se instantaneamente ao seu Wi-Fi doméstico</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Smartphone className="w-12 h-12 text-purple-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Interface Simples</h3>
            <p className="text-gray-600">Design intuitivo para celular e desktop</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Wifi className="w-12 h-12 text-orange-600 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Acesso Remoto</h3>
            <p className="text-gray-600">Conecte-se de qualquer lugar do mundo</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-3xl font-bold text-center mb-8">Como Funciona</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Configure seu Roteador</h3>
              <p className="text-gray-600">Instale o software VPN no seu roteador doméstico</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Cadastre-se</h3>
              <p className="text-gray-600">Crie sua conta e vincule seu dispositivo</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl font-bold text-blue-600">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Conecte-se</h3>
              <p className="text-gray-600">Um clique e você está conectado ao seu Wi-Fi</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}