// Página do Cronograma Gantt
// Componente principal que exibe o gráfico de Gantt

import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { useQuery } from "@tanstack/react-query";
import GanttChart from "@/components/project/GanttChart";

// Implementação completa disponível no projeto Base44