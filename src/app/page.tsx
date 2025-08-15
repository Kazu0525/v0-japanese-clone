'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Copy, Sparkles, Code, Eye, Lightbulb } from 'lucide-react';
import LanguageToggle from './components/LanguageToggle';
import { useLanguage } from './contexts/LanguageContext';
import { toast, Toaster } from 'react-hot-toast';

export default function Home() {
  const { t } = useLanguage();
  const [prompt, setPrompt] = useState('');
  const [generatedCode, setGeneratedCode] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setIsGenerating(true);
    try {
      const response = await fetch('/api/generate-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      });

      const data = await response.json();
      if (response.ok) {
        setGeneratedCode(data.html);
        toast.success(t('success_generated'));
      } else {
        toast.error(data.error || t('error_generation'));
      }
    } catch (error) {
      toast.error(t('error_network'));
    } finally {
      setIsGenerating(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCode);
    toast.success(t('success_copied'));
  };

  const handleExampleClick = (exampleKey: string) => {
    setPrompt(t(exampleKey));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Toaster position="top-right" />

      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Sparkles className="w-8 h-8 text-blue-600" />
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {t('title')}
              </h1>
              <p className="text-sm text-gray-600">{t('subtitle')}</p>
            </div>
          </div>
          <LanguageToggle />
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        {/* Description */}
        <div className="text-center mb-8">
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            {t('description')}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Code className="w-5 h-5" />
                  {t('generate_button')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <Textarea
                    placeholder={t('prompt_placeholder')}
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    className="min-h-[120px] resize-none"
                  />
                  <div className="flex gap-2">
                    <Button
                      type="submit"
                      disabled={isGenerating || !prompt.trim()}
                      className="flex-1 gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      {isGenerating ? t('generating') : t('generate_button')}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      onClick={() => {setPrompt(''); setGeneratedCode('');}}
                    >
                      {t('reset')}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            {/* Examples */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lightbulb className="w-5 h-5" />
                  {t('examples')}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {['example_1', 'example_2', 'example_3'].map((exampleKey) => (
                    <Badge
                      key={exampleKey}
                      variant="secondary"
                      className="cursor-pointer hover:bg-blue-100 mr-2 mb-2"
                      onClick={() => handleExampleClick(exampleKey)}
                    >
                      {t(exampleKey)}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Preview Section */}
          <div className="space-y-6">
            <Card className="min-h-[500px]">
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center gap-2">
                    <Eye className="w-5 h-5" />
                    {t('preview_tab')}
                  </CardTitle>
                  {generatedCode && (
                    <Button onClick={copyToClipboard} variant="outline" size="sm">
                      <Copy className="w-4 h-4 mr-2" />
                      {t('copy_code')}
                    </Button>
                  )}
                </div>
              </CardHeader>
              <CardContent>
                {!generatedCode ? (
                  <div className="flex items-center justify-center h-64 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                    <div className="text-center">
                      <Sparkles className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                      <p>{t('generate_button')}</p>
                    </div>
                  </div>
                ) : (
                  <Tabs defaultValue="preview" className="w-full">
                    <TabsList>
                      <TabsTrigger value="preview" className="gap-2">
                        <Eye className="w-4 h-4" />
                        {t('preview_tab')}
                      </TabsTrigger>
                      <TabsTrigger value="code" className="gap-2">
                        <Code className="w-4 h-4" />
                        {t('code_tab')}
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="preview" className="border rounded-lg p-4 min-h-[300px] bg-white">
                      <div
                        dangerouslySetInnerHTML={{ __html: generatedCode }}
                        className="w-full h-full"
                      />
                    </TabsContent>

                    <TabsContent value="code" className="border rounded-lg overflow-hidden">
                      <pre className="bg-gray-900 text-green-400 p-4 overflow-auto max-h-[300px] text-sm">
                        <code>{generatedCode}</code>
                      </pre>
                    </TabsContent>
                  </Tabs>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 py-8 text-gray-600">
          <p>{t('footer_text')}</p>
        </footer>
      </main>
    </div>
  );
}
