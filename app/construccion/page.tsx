"use client";
// Forzar actualización de Vercel

import React, { useState } from "react";
import { Navigation } from "@/components/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, BookOpen, ArrowLeft, ExternalLink, Globe } from "lucide-react";
import Link from "next/link";
import { AlertDialog, AlertDialogAction, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";

const documents = [
  {
    title: "Reglamento Ley Orgánica para la Atención y Desarrollo Integral de las Personas Adultas Mayores",
    fileName: "REGLAMENTO DE LA LEY ORGÁNICA PARA LA ATENCIÓN Y DESARROLLO INTEGRAL DE LAS PERSONAS ADULTAS MAYORES.PDF",
    description: "Reglamento de la Ley Orgánica para la atención y desarrollo integral de las personas adultas mayores.",
    href: "/ReglamentoLeyAdultosMayores.pdf",
    viewOnline: true,
  },
  {
    title: "Convención Colectiva FETRATEL-CANTV 2023-2025 << DIGITAL >>",
    fileName: "",
    description: "CONVENCIÓN COLECTIVA de trabajo entre la Federación de Trabajadores de Telecomunicaciones de Venezuela y CANTV, EN FORMATO WEB CON BOX DE CONSULTA RAPIDA.",
    href: "https://cc23-25.vercel.app",
    isExternalWeb: true,
  },
  {
    title: "Descargar Autorización Bolsa Alim.",
    fileName: "AutorizacionBolsa.pdf",
    description: "Documento de autorización para la bolsa de alimentación.",
    href: "https://pub-191743e1ba734c8eaa9ae902e6a12737.r2.dev/AutorizacionBolsa.pdf",
  },
  {
    title: "Estatutos de AJUPTEL ZULIA",
    fileName: "Estatutos.pdf",
    description: "Documento completo con los estatutos de la Asociación de Jubilados y Pensionados de Teléfonos de Venezuela, seccional Zulia.",
    href: "https://pub-191743e1ba734c8eaa9ae902e6a12737.r2.dev/Estatutos.pdf",
  },
  {
    title: "Convención Colectiva FETRATEL-CANTV 2023-2025",
    fileName: "Cc.pdf",
    description: "Convención colectiva de trabajo entre la Federación de Trabajadores de Telecomunicaciones de Venezuela y CANTV.",
    href: "https://pub-191743e1ba734c8eaa9ae902e6a12737.r2.dev/Cc.pdf",
  },
  {
    title: "Análisis Financiero CANTV al 31/12/2025",
    fileName: "analisis financiero Cantv al 31_12_2025.pdf",
    description: "Informe de análisis financiero de la Compañía Anónima Nacional Teléfonos de Venezuela (CANTV) al 31 de diciembre de 2025.",
    href: "/analisis-financiero-cantv-31-12-2025.pdf",
    viewOnline: true,
  },
];

export default function DocumentosPage() {
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [downloadedFileName, setDownloadedFileName] = useState("");
  const handleDownload = (e: React.MouseEvent, docHref: string, docFileName: string) => {
    e.preventDefault(); // Previene la navegación por defecto del Link

    const link = document.createElement('a');
    link.href = docHref;
    link.setAttribute('download', docFileName); // Atributo download para forzar la descarga
    document.body.appendChild(link);
    link.click(); // Simula un click para iniciar la descarga
    document.body.removeChild(link); // Limpia el elemento

    setDownloadedFileName(docFileName);
    setShowDownloadModal(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main className="container mx-auto px-4 py-10">
        <div className="mb-8">
          <Link href="/">
            <Button variant="outline" className="touch-target">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Volver al Inicio
            </Button>
          </Link>
        </div>
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold tracking-tight lg:text-5xl">
            Consulta de Documentos
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Accede a los documentos importantes para la comunidad de jubilados.
          </p>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-1 gap-8">
          {documents.map((doc) => (
            <Card key={doc.href} className="hover:shadow-lg transition-shadow">
              <CardHeader className="flex flex-row items-start gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  {doc.isExternalWeb ? (
                    <Globe className="w-6 h-6 text-primary" />
                  ) : (
                    <BookOpen className="w-6 h-6 text-primary" />
                  )}
                </div>
                <div>
                  <CardTitle>{doc.title}</CardTitle>
                  <CardDescription>{doc.description}</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                {doc.isExternalWeb ? (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto"
                    >
                      <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90">
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Abrir Convención Digital (Web)
                      </Button>
                    </a>
                    <span className="text-xs text-muted-foreground">
                      Se abre en una pestaña externa para regresar fácilmente a InfoDoc.
                    </span>
                  </div>
                ) : doc.viewOnline ? (
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                    <a
                      href={doc.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto"
                    >
                      <Button className="w-full sm:w-auto bg-yellow-400 hover:bg-yellow-500 text-black font-semibold shadow-sm">
                        <FileText className="w-4 h-4 mr-2 text-black" />
                        Leer en Línea o Descargar (PDF)
                      </Button>
                    </a>
                    <span className="text-xs text-muted-foreground">
                      Se abre en el visor del navegador con opción de guardado o descarga.
                    </span>
                  </div>
                ) : doc.href.includes("AutorizacionBolsa") ? (
                  <Link href="/documentos/autorizacion-bolsa">
                    <Button className="w-full sm:w-auto">
                      <FileText className="w-4 h-4 mr-2" />
                      Ver Opciones de Descarga
                    </Button>
                  </Link>
                ) : (
                  <Button
                    className="w-full sm:w-auto"
                    onClick={(e) => handleDownload(e, doc.href, doc.fileName)}
                  >
                    <FileText className="w-4 h-4 mr-2" />
                    Descargar Documento (PDF)
                  </Button>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </main>

      {/* Download Confirmation Modal */}
      <AlertDialog open={showDownloadModal} onOpenChange={setShowDownloadModal}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Descarga Completada</AlertDialogTitle>
            <AlertDialogDescription>
              El archivo "{downloadedFileName}" se ha descargado correctamente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={() => setShowDownloadModal(false)}>Cerrar</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}