export type CpuType = undefined 
    | 'default'
    | '6502' 
    | '6502X'
    | '6502DTV'
    | '65SC02'
    | '65C02'
    | 'W65C02'
    | '65CE02'
    | '4510'
    | '45GS02'
    | 'HuC6280'
    | 'M740'
    | '65816'
    | 'sweet16';

export interface Ca65Settings {
    enableCa65StdErrDiagnostics: boolean;
    executablePath: string;
    enableUnusedSymbolDiagnostics: boolean;
    includeDirs: string[];
    binIncludeDirs: string[];
    autoIncludeExtensions: string[];
    anonymousLabelIndexHints: boolean;
    importFromHints: boolean;
    additionalExtensions: string[];
    smartFolding: boolean;
    implicitImports: boolean;
    lineContinuations: boolean;
    cpuType: CpuType;
    additionalArguments: string[];
}

export const documentSettings: Map<string, Thenable<Ca65Settings>> = new Map();
