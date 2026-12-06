"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { X, ArrowUpRight, Layers } from "lucide-react";

interface TechLogo {
  name: string;
  icon: React.ReactNode;
}

interface StackCategory {
  title: string;
  subtitle: string;
  items: { name: string; detail?: string }[];
}

const TOP_RIBBON_TEXT = [
  "SYSTEMS ARCHITECTURE",
  "APPLIED 3D DEEP LEARNING",
  "FULL-STACK ENGINEERING",
  "DEVSECOPS & BARE-METAL INFRA",
  "QUANTITATIVE FINTECH",
  "MOBILE SECURITY",
];

const BOTTOM_RIBBON_TEXT = [
  "FIRST-PRINCIPLES PRIMITIVES",
  "ZERO-TRUST MULTI-TENANCY",
  "PRODUCTION SAAS",
  "LOW-LEVEL RUST & KOTLIN",
  "EXPLAINABLE AI",
  "DISTRIBUTED CLUSTERS",
];

const TECH_LOGOS: TechLogo[] = [
  {
    name: "Python",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M11.914 0C5.82 0 6.2 2.656 6.2 2.656l.007 2.752h5.814v.826H3.9S0 5.789 0 11.969c0 6.18 3.403 5.96 3.403 5.96h2.03v-2.867s-.109-3.42 3.35-3.42h5.766s3.24.052 3.24-3.148V3.202S18.28 0 11.914 0zM8.708 1.85a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1zm3.378 22.15c6.094 0 5.714-2.656 5.714-2.656l-.007-2.752h-5.814v-.826h8.121S24 18.211 24 12.031c0-6.18-3.403-5.96-3.403-5.96h-2.03v2.867s.109 3.42-3.35 3.42H9.451s-3.24-.052-3.24 3.148v5.292S5.72 24 12.086 24zm3.206-1.85a1.05 1.05 0 1 1 0-2.1 1.05 1.05 0 0 1 0 2.1z" />
      </svg>
    ),
  },
  {
    name: "TypeScript",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63c.503.332 1.046.588 1.627.768.582.18 1.148.27 1.698.27.326 0 .62-.027.882-.082a1.73 1.73 0 0 0 .647-.246c.17-.11.3-.249.389-.415a1.21 1.21 0 0 0 .134-.581c0-.23-.063-.436-.188-.618a2.32 2.32 0 0 0-.527-.502 5.368 5.368 0 0 0-.8-.45 14.33 14.33 0 0 0-.996-.416 7.992 7.992 0 0 1-1.227-.613 4.308 4.308 0 0 1-.915-.742 3.04 3.04 0 0 1-.57-.937 3.35 3.35 0 0 1-.198-1.186c0-.617.12-1.146.36-1.588a3.13 3.13 0 0 1 .982-1.077c.418-.282.9-.49 1.448-.621.547-.132 1.128-.198 1.743-.198zM6.605 12.14v10.036H9.21V12.14h3.226V9.974H3.38v2.166z" />
      </svg>
    ),
  },
  {
    name: "Rust",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M23.833 11.498l-1.53-.884.331-1.734-1.76-.232-.39-1.72-1.741.45-1.033-1.43-1.43 1.033-1.484-.959-.959 1.484-1.725-.345-.345 1.725-1.766.298.298 1.766-1.53.884.884 1.53-1.045 1.422 1.422 1.045-.45 1.741 1.72.39.232 1.76 1.734-.331.884 1.53 1.53-.884 1.422 1.045 1.045-1.422 1.741.45.39-1.72 1.76-.232-.331-1.734 1.53-.884-.884-1.53 1.045-1.422-1.422-1.045.45-1.741-1.72-.39-.232-1.76-1.734.331-.884-1.53-1.53.884-1.422-1.045-1.045 1.422-1.741-.45-.39 1.72-1.76.232.331 1.734-1.53.884zm-11.833 6.502c-3.314 0-6-2.686-6-6s2.686-6 6-6 6 2.686 6 6-2.686 6-6 6zm-2.5-9v6h2v-2h1.2l1.3 2h2.2l-1.55-2.35c.85-.35 1.35-1.05 1.35-1.95 0-1.35-1-2.2-2.5-2.2h-4zm2 1.6h1.3c.6 0 1 .3 1 .8s-.4.8-1 .8h-1.3v-1.6z" />
      </svg>
    ),
  },
  {
    name: "Next.js",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M11.572 0c-.176 0-.31.001-.358.007a19.76 19.76 0 0 1-.364.033C7.443.346 4.25 2.185 2.228 5.012a11.875 11.875 0 0 0-2.119 5.243c-.096.659-.108.854-.108 1.747s.012 1.089.108 1.748c.652 4.506 3.86 8.292 8.209 9.695.779.25 1.6.422 2.534.525.363.04 1.935.04 2.299 0 1.611-.178 2.977-.577 4.323-1.264.207-.106.247-.134.219-.158-.02-.013-.9-1.193-1.955-2.62l-1.919-2.592-2.404-3.558a338.739 338.739 0 0 0-2.422-3.556c-.009-.002-.018 1.579-.023 3.51-.007 3.38-.01 3.515-.052 3.595a.426.426 0 0 1-.206.214c-.075.037-.14.044-.495.044H7.81l-.108-.068a.438.438 0 0 1-.157-.171l-.05-.106.006-4.703.007-4.705.072-.092a.645.645 0 0 1 .174-.143c.096-.047.134-.051.54-.051.478 0 .558.018.682.154.035.038 1.337 1.999 2.895 4.361a10760.433 10760.433 0 0 0 4.735 7.17l1.9 2.879.096-.063a12.317 12.317 0 0 0 2.466-2.163 11.944 11.944 0 0 0 2.824-6.134c.096-.66.108-.854.108-1.748 0-.893-.012-1.088-.108-1.747-.652-4.506-3.859-8.292-8.208-9.695a12.597 12.597 0 0 0-2.499-.523A33.119 33.119 0 0 0 11.572 0zm4.069 7.217c.347 0 .408.005.486.047a.473.473 0 0 1 .237.277c.018.06.023 1.365.018 4.304l-.006 4.218-.744-1.14-.746-1.14v-3.066c0-1.982.01-3.097.023-3.15a.478.478 0 0 1 .233-.296c.096-.05.13-.054.5-.054z" />
      </svg>
    ),
  },
  {
    name: "React",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 10.11c1.03 0 1.87.84 1.87 1.89 0 1-.84 1.85-1.87 1.85S10.13 13 10.13 12c0-1.05.84-1.89 1.87-1.89M7.37 20c.63.38 2.01-.2 3.6-1.7-.52-.59-1.03-1.23-1.51-1.9a22.7 22.7 0 0 1-2.4-.36c-.51 2.14-.32 3.61.31 3.96m.71-5.74l-.29-.51c-.11.29-.22.58-.29.86.27.06.57.11.88.16l-.3-.51m6.54-.76l.81-1.5-.81-1.5c-.3-.53-.62-1-.91-1.47C13.17 9 12.6 9 12 9c-.6 0-1.17 0-1.71.03-.29.47-.61.94-.91 1.47L8.57 12l.81 1.5c.3.53.62 1 .91 1.47.54.03 1.11.03 1.71.03.6 0 1.17 0 1.71-.03.29-.47.61-.94.91-1.47M12 6.78c-.19.22-.39.45-.59.72h1.18c-.2-.27-.4-.5-.59-.72m0 10.44c.19-.22.39-.45.59-.72h-1.18c.2.27.4.5.59.72M16.62 4c-.62-.38-2 .2-3.59 1.7.52.59 1.03 1.23 1.51 1.9.82.08 1.63.2 2.4.36.51-2.14.32-3.61-.32-3.96m-.7 5.74l.29.51c.11-.29.22-.58.29-.86-.27-.06-.57-.11-.88-.16l.3.51m1.45-7.05c1.47.84 1.63 3.05 1.01 5.63 2.54.75 4.37 1.99 4.37 3.68 0 1.69-1.83 2.93-4.37 3.68.62 2.58.46 4.79-1.01 5.63-1.46.84-3.45-.12-5.37-1.95-1.92 1.83-3.91 2.79-5.38 1.95-1.46-.84-1.62-3.05-1-5.63-2.54-.75-4.37-1.99-4.37-3.68 0-1.69 1.83-2.93 4.37-3.68-.62-2.58-.46-4.79 1-5.63 1.47-.84 3.46.12 5.38 1.95 1.92-1.83 3.91-2.79 5.37-1.95M17.08 12c.34.75.64 1.5.89 2.26 2.1-.63 3.28-1.53 3.28-2.26 0-.73-1.18-1.63-3.28-2.26-.25.76-.55 1.51-.89 2.26M6.92 12c-.34-.75-.64-1.5-.89-2.26-2.1.63-3.28 1.53-3.28 2.26 0 .73 1.18 1.63 3.28 2.26.25-.76.55-1.51.89-2.26m9 2.26l-.3.51c.31-.05.61-.1.88-.16-.07-.28-.18-.57-.29-.86l-.29.51m-2.89 4.04c1.59 1.5 2.97 2.08 3.59 1.7.64-.35.83-1.82.32-3.96-.77.16-1.58.28-2.4.36-.48.67-.99 1.31-1.51 1.9M8.08 9.74l.3-.51c-.31.05-.61.1-.88.16.07.28.18.57.29.86l.29-.51m2.89-4.04C9.38 4.2 8 3.62 7.37 4c-.63.35-.82 1.82-.31 3.96a22.7 22.7 0 0 1 2.4-.36c.48-.67.99-1.31 1.51-1.9z" />
      </svg>
    ),
  },
  {
    name: "PyTorch",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12.005 0L4.952 7.053a9.865 9.865 0 0 0 0 14.022 9.866 9.866 0 0 0 14.022 0c3.984-3.9 3.986-10.205.085-14.023l-1.744 1.743c2.904 2.905 2.904 7.634 0 10.538s-7.634 2.904-10.538 0-2.904-7.634 0-10.538l4.647-4.646.582-.665V0zm3.568 3.897a1.287 1.287 0 0 0-1.287 1.287 1.287 1.287 0 0 0 1.287 1.287 1.287 1.287 0 0 0 1.287-1.287 1.287 1.287 0 0 0-1.287-1.287z" />
      </svg>
    ),
  },
  {
    name: "FastAPI",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 0C5.375 0 0 5.375 0 12c0 6.627 5.375 12 12 12 6.626 0 12-5.373 12-12 0-6.625-5.373-12-12-12zm-.624 21.62v-7.528H7.19L13.203 2.38v7.528h4.029L11.376 21.62z" />
      </svg>
    ),
  },
  {
    name: "Docker",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M13.983 11.078h2.119a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.119a.185.185 0 0 0-.185.185v1.888c0 .102.083.185.185.185m-2.954-5.43h2.118a.186.186 0 0 0 .186-.186V3.574a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.186m0 2.716h2.118a.187.187 0 0 0 .186-.186V6.29a.186.186 0 0 0-.186-.185h-2.118a.185.185 0 0 0-.185.185v1.887c0 .102.082.186.185.186m-2.93 0h2.12a.186.186 0 0 0 .184-.186V6.29a.185.185 0 0 0-.185-.185H8.1a.185.185 0 0 0-.185.185v1.887c0 .102.083.186.185.186m-2.964 0h2.119a.186.186 0 0 0 .185-.186V6.29a.185.185 0 0 0-.185-.185H5.136a.186.186 0 0 0-.186.185v1.887c0 .102.084.186.186.186m5.893 2.715h2.118a.186.186 0 0 0 .186-.185V9.006a.186.186 0 0 0-.186-.186h-2.118a.185.185 0 0 0-.185.185v1.888c0 .102.082.185.185.185m-2.93 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.083.185.185.185m-2.964 0h2.119a.185.185 0 0 0 .185-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.186.186 0 0 0-.186.186v1.887c0 .102.084.185.186.185m-2.92 0h2.12a.185.185 0 0 0 .184-.185V9.006a.185.185 0 0 0-.184-.186h-2.12a.185.185 0 0 0-.184.185v1.888c0 .102.082.185.185.185M23.763 9.89c-.065-.051-.672-.51-1.954-.51-.338.001-.676.03-1.01.087-.248-1.7-1.653-2.53-1.716-2.566l-.344-.199-.226.327c-.284.438-.49.922-.612 1.43-.23.97-.09 1.882.403 2.661-.595.332-1.55.413-1.744.42H.751a.751.751 0 0 0-.75.748 11.376 11.376 0 0 0 .692 4.062c.545 1.428 1.355 2.48 2.41 3.124 1.18.723 3.1 1.137 5.275 1.137.983.003 1.963-.086 2.93-.266a12.248 12.248 0 0 0 3.823-1.389c.98-.567 1.86-1.288 2.61-2.136 1.252-1.418 1.998-2.997 2.553-4.4h.221c1.372 0 2.215-.549 2.68-1.009.309-.293.55-.65.707-1.046l.098-.288z" />
      </svg>
    ),
  },
  {
    name: "PostgreSQL",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M17.128 0a11.367 11.367 0 0 0-3.195.469 12.11 12.11 0 0 0-1.933.767 11.83 11.83 0 0 0-1.933-.767A11.367 11.367 0 0 0 6.872 0C3.314 0 .65 2.68.65 6.467c0 3.633 1.622 7.51 3.57 10.175.475.65.94 1.18 1.385 1.576.337.3.662.53.972.685.275.138.532.213.768.213.558 0 .93-.357 1.158-.752.275-.477.41-1.08.458-1.644.035-.412.027-.817.002-1.155.344.086.695.148 1.035.184.287.03.574.044.86.044.33 0 .66-.02.987-.061.404-.05.8-.135 1.183-.253-.023.33-.026.71.011 1.096.05.534.186 1.124.462 1.594.234.399.615.759 1.182.759.236 0 .493-.075.768-.213.31-.155.635-.385.972-.685.445-.396.91-.926 1.385-1.576 1.948-2.665 3.57-6.542 3.57-10.175C23.35 2.68 20.686 0 17.128 0zm-5.128 19.864c-.473 0-.897.14-1.229.36-.332.22-.587.523-.746.869-.16.347-.224.738-.202 1.127.023.389.133.776.333 1.106.2.33.49.602.838.773.348.17.752.24 1.156.197.404-.042.785-.196 1.09-.446.306-.25.535-.595.65-.983.116-.388.116-.812 0-1.2-.115-.388-.344-.733-.65-.983a2.126 2.126 0 0 0-1.24-.82z" />
      </svg>
    ),
  },
  {
    name: "Kotlin",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M24 24H0V0h24L12 12Z" />
      </svg>
    ),
  },
  {
    name: "Linux",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12.504 0c-.155 0-.315.008-.48.021-4.226.333-3.105 4.807-3.17 6.298-.076 1.092-.3 1.953-1.05 3.02-.885 1.056-2.127 2.106-2.739 3.324-.52 1.033-.648 2.257-.273 3.438.198.625.543 1.196.98 1.678-.246.462-.384.996-.33 1.547.087.893.753 1.622 1.635 1.773.763.131 1.514-.148 2.028-.687.482.226 1.028.348 1.602.348.57 0 1.112-.12 1.592-.343.515.536 1.264.812 2.024.68.882-.15 1.548-.88 1.635-1.773.054-.55-.084-1.084-.33-1.546.437-.482.782-1.053.98-1.678.375-1.181.247-2.405-.273-3.438-.612-1.218-1.854-2.268-2.739-3.324-.75-1.067-.974-1.928-1.05-3.02-.065-1.491 1.056-5.965-3.17-6.298A6.23 6.23 0 0 0 12.504 0zm-1.957 4.74c.426 0 .772.42.772.938s-.346.938-.772.938-.772-.42-.772-.938.346-.938.772-.938zm3.076 0c.426 0 .772.42.772.938s-.346.938-.772.938-.772-.42-.772-.938.346-.938.772-.938zm-1.538 2.138c.96 0 1.738.587 1.738 1.312 0 .724-.778 1.312-1.738 1.312s-1.738-.588-1.738-1.312c0-.725.778-1.312 1.738-1.312z" />
      </svg>
    ),
  },
  {
    name: "Proxmox",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 1.5L1.5 7.5v9L12 22.5l10.5-6v-9L12 1.5zm0 2.311l8.019 4.582L12 12.976 3.981 8.393 12 3.811zm-8.5 6.322l7.5 4.286v6.27l-7.5-4.286v-6.27zm9.5 10.556v-6.27l7.5-4.286v6.27l-7.5 4.286z" />
      </svg>
    ),
  },
  {
    name: "Tailwind CSS",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z" />
      </svg>
    ),
  },
  {
    name: "Nginx",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6 16.59c0 .705-.646 1.29-1.529 1.29-.631 0-1.351-.255-1.801-.81l-6-7.14v6.66c0 .72-.57 1.29-1.275 1.29-.72 0-1.395-.57-1.395-1.29V7.41c0-.705.646-1.29 1.529-1.29.631 0 1.351.255 1.801.81l6 7.14V7.41c0-.72.57-1.29 1.275-1.29.72 0 1.395.57 1.395 1.29v9.18z" />
      </svg>
    ),
  },
  {
    name: "Cloudflare",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M16.5088 16.8447c.1475-.5068.0908-.9707-.1553-1.3154-.2246-.3164-.6045-.499-1.0615-.5205l-8.6592-.1123a.1559.1559 0 0 1-.1333-.0713.1583.1583 0 0 1-.0156-.1475c.0352-.1055.1406-.1826.2539-.1895l8.7363-.1123c1.0361-.0498 2.1592-.8867 2.5537-1.9121l.499-1.2939c.0205-.0566.0283-.1191.0146-.1826-.5625-2.5469-2.835-4.4443-5.5508-4.4443-2.5039 0-4.6357 1.6172-5.4033 3.8613-.4922-.3662-1.1172-.5625-1.793-.499-1.2012.1191-2.165 1.082-2.2842 2.2832-.0283.3096.0068.6123.0908.8936C1.6309 13.3477 0 14.9434 0 16.9219c0 .1826.0137.3662.042.542a.2452.2452 0 0 0 .2393.2109h15.9258a.2966.2966 0 0 0 .2881-.2178l.0136-.6123zm2.6875-4.5781c-.0771 0-.1611.0068-.2393.0137a.1526.1526 0 0 0-.1338.1055l-.3379 1.1738c-.1475.5068-.0908.9707.1553 1.3154.2246.3164.6045.499 1.0615.5205l1.8418.1123c.0635.0068.1191.0352.1475.0771a.162.162 0 0 1 .0137.1475c-.0352.1055-.1406.1826-.2539.1895l-1.9121.1123c-1.043.0498-2.166.8867-2.5596 1.9121l-.1406.3662c-.0283.0703.0215.1475.0986.1475h6.5977a.252.252 0 0 0 .2461-.1826A4.777 4.777 0 0 0 24 16.6543c0-2.4268-1.9688-4.3877-4.8037-4.3877z" />
      </svg>
    ),
  },
  {
    name: "Firebase",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M3.89 15.672L6.255.461A.542.542 0 0 1 7.27.288l2.543 4.771zm16.794 3.692l-2.25-14a.54.54 0 0 0-.919-.295L3.316 19.365l7.856 4.427a1.621 1.621 0 0 0 1.588 0zM14.3 7.147l-1.82-3.482a.542.542 0 0 0-.96 0L3.53 17.984z" />
      </svg>
    ),
  },
  {
    name: "Git",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M23.546 10.93L13.067.452c-.604-.603-1.582-.603-2.188 0L8.708 2.627l2.76 2.76c.645-.215 1.379-.07 1.889.441.516.515.658 1.258.438 1.9l2.658 2.66c.645-.223 1.387-.078 1.9.435.721.72.721 1.884 0 2.604-.719.719-1.881.719-2.6 0-.539-.541-.674-1.337-.404-1.996L12.86 8.955v6.525c.176.086.342.203.488.348.713.721.713 1.883 0 2.6-.719.721-1.889.721-2.609 0-.719-.719-.719-1.879 0-2.598.182-.184.391-.321.614-.415V8.81c-.223-.094-.432-.231-.614-.415-.545-.545-.676-1.342-.397-2.001L7.624 3.671.453 10.84c-.603.605-.603 1.584 0 2.189l10.48 10.477c.604.604 1.582.604 2.186 0l10.427-10.427c.605-.604.605-1.584 0-2.189z" />
      </svg>
    ),
  },
];

const STACK_CATEGORIES: StackCategory[] = [
  {
    title: "Languages",
    subtitle: "Systems, application, and quantitative programming",
    items: [
      { name: "Python", detail: "AI/ML, FastAPI, Backtesting" },
      { name: "TypeScript", detail: "Type-safe full-stack apps" },
      { name: "JavaScript", detail: "Node.js, browser runtimes" },
      { name: "Rust", detail: "Tauri 2 core & file I/O" },
      { name: "Kotlin", detail: "Android MVVM & AudioTrack" },
      { name: "C / C++", detail: "Systems & DSA" },
      { name: "Java", detail: "OOP & core engineering" },
      { name: "SQL", detail: "PostgreSQL & SQLite" },
    ],
  },
  {
    title: "Frontend & Desktop",
    subtitle: "High-velocity interfaces and native apps",
    items: [
      { name: "Next.js 14/15", detail: "App Router & SSR" },
      { name: "React 18", detail: "Interactive analytics UIs" },
      { name: "React Native", detail: "Cross-platform mobile" },
      { name: "Android Native", detail: "MVVM, Room, Custom Canvas" },
      { name: "Tauri 2", detail: "Rust + React desktop" },
      { name: "Tailwind CSS", detail: "Design systems" },
      { name: "Vite", detail: "Fast client tooling" },
    ],
  },
  {
    title: "Backend & Data",
    subtitle: "APIs, persistence, and zero-trust storage",
    items: [
      { name: "FastAPI", detail: "Async Python services" },
      { name: "Flask", detail: "Quant & ML backends" },
      { name: "Node.js / Express", detail: "Proxies & REST APIs" },
      { name: "Hono", detail: "Cloudflare Workers edge" },
      { name: "PostgreSQL", detail: "Alembic, RLS, multi-tenancy" },
      { name: "SQLite / Room", detail: "Offline-first & atomic jobs" },
      { name: "Firebase / Supabase", detail: "Real-time sync & auth" },
    ],
  },
  {
    title: "AI / Machine Learning",
    subtitle: "Built from first principles & medical research",
    items: [
      { name: "PyTorch", detail: "3D ConvNets & custom training" },
      { name: "3D Conv3D & CBAM", detail: "Volumetric sMRI attention" },
      { name: "XGBoost", detail: "Market regime classification" },
      { name: "SHAP", detail: "Explainable AI drivers" },
      { name: "Autograd from Scratch", detail: "Backprop & graph traversal" },
      { name: "Black-Scholes Engine", detail: "Real-time option Greeks" },
    ],
  },
  {
    title: "DevOps & Bare-Metal Infra",
    subtitle: "Self-hosted clusters and automated pipelines",
    items: [
      { name: "Proxmox VE", detail: "4-node private cloud cluster" },
      { name: "Docker", detail: "Multi-stage container builds" },
      { name: "Jenkins & Gitea", detail: "Automated CI/CD webhooks" },
      { name: "SonarQube & Bandit", detail: "Automated security gates" },
      { name: "Nginx", detail: "TLS termination & rate limits" },
      { name: "Cloudflare Tunnels", detail: "Sub-260ms edge exposure" },
      { name: "Linux (Debian/Ubuntu)", detail: "Server & kernel tuning" },
    ],
  },
  {
    title: "CS & Security Fundamentals",
    subtitle: "Under-the-hood reliability & cryptography",
    items: [
      { name: "Argon2id & JWT", detail: "RFC 9106 auth & rotation" },
      { name: "Zero-Trust Multi-Tenancy", detail: "BOLA / IDOR protection" },
      { name: "Network Auditing", detail: "Evil Twin, ARP, DNS, RF" },
      { name: "SHA-256 & Chunked I/O", detail: "Crash-resilient transfers" },
      { name: "OS, Networks & DBMS", detail: "Core engineering rigor" },
    ],
  },
];

export default function TechStackRibbon() {
  const [isOpen, setIsOpen] = useState(false);
  const [isRendered, setIsRendered] = useState(false);
  const [playMobileCursor, setPlayMobileCursor] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasTriggeredTapRef = useRef(false);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openSheet = useCallback(() => {
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    setIsRendered(true);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => setIsOpen(true));
    });
  }, []);

  const closeSheet = useCallback(() => {
    setIsOpen(false);
    if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
    closeTimerRef.current = setTimeout(() => {
      setIsRendered(false);
    }, 500);
  }, []);

  // Detect when ribbon is scrolled into view: trigger the mobile circle cursor glide + tap animation once
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    let endTimer: ReturnType<typeof setTimeout> | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasTriggeredTapRef.current) {
            hasTriggeredTapRef.current = true;
            setPlayMobileCursor(true);
            endTimer = setTimeout(() => {
              setPlayMobileCursor(false);
            }, 2700);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (endTimer) clearTimeout(endTimer);
    };
  }, []);

  // Lock body scroll and listen for Escape when modal is open
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        closeSheet();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeSheet]);

  return (
    <>
      <section
        ref={sectionRef}
        data-theme="light"
        aria-label="Technical Stack Ribbon"
        onClick={openSheet}
        className="group relative w-full bg-[#f5f5f7] border-y border-black/[0.08] py-7 sm:py-8 overflow-hidden cursor-pointer select-none"
      >
        {/* Left & Right Subtle Edge Fade Masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#f5f5f7] to-transparent z-20" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#f5f5f7] to-transparent z-20" />

        {/* Marquee Container (blurs smoothly on desktop hover) */}
        <div className="flex flex-col gap-4 sm:gap-5 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] md:group-hover:blur-[6px] md:group-hover:scale-[0.99] md:group-hover:opacity-65">
          {/* Line 1: Top subtle text going Left -> Right */}
          <div className="overflow-hidden w-full">
            <div className="animate-marquee-ltr flex items-center">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {TOP_RIBBON_TEXT.map((text, idx) => (
                    <span
                      key={`${dup}-${idx}`}
                      className="flex items-center text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-[#6e6e73] uppercase whitespace-nowrap"
                    >
                      <span className="px-4 sm:px-6">{text}</span>
                      <span className="text-[#86868b]/60">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Line 2: Middle tech stack logos going Right -> Left */}
          <div className="overflow-hidden w-full py-1">
            <div className="animate-marquee-rtl flex items-center">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {TECH_LOGOS.map((tech, idx) => (
                    <div
                      key={`${dup}-${idx}`}
                      className="flex items-center gap-2.5 px-5 sm:px-7 text-[#1d1d1f]/80 hover:text-[#000000] transition-colors"
                    >
                      <span className="text-[#1d1d1f]">{tech.icon}</span>
                      <span className="text-sm sm:text-base font-medium tracking-[-0.01em] whitespace-nowrap">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Line 3: Bottom subtle text going Left -> Right */}
          <div className="overflow-hidden w-full">
            <div className="animate-marquee-ltr flex items-center">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex items-center shrink-0">
                  {BOTTOM_RIBBON_TEXT.map((text, idx) => (
                    <span
                      key={`${dup}-${idx}`}
                      className="flex items-center text-[10px] sm:text-[11px] font-medium tracking-[0.22em] text-[#6e6e73] uppercase whitespace-nowrap"
                    >
                      <span className="px-4 sm:px-6">{text}</span>
                      <span className="text-[#86868b]/60">·</span>
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Desktop Hover Overlay + Apple Blue Pill CTA */}
        <div className="hidden md:flex absolute inset-0 z-30 items-center justify-center bg-[#f5f5f7]/25 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)]">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setIsOpen(true);
            }}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-[13px] font-medium tracking-[-0.01em] text-white bg-[#0071e3] hover:bg-[#0077ed] active:bg-[#006edb] shadow-lg transform scale-95 group-hover:scale-100 transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer"
          >
            <Layers className="w-4 h-4" />
            <span>Explore Tech Stack</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        {/* Mobile Circle Cursor: glides up from bottom, stops at center, taps, then disappears */}
        {playMobileCursor && (
          <div
            aria-hidden="true"
            className="flex md:hidden absolute inset-0 z-30 items-center justify-center pointer-events-none"
          >
            <div className="relative flex items-center justify-center animate-mobile-cursor">
              {/* Tap ripple ring */}
              <span className="absolute h-12 w-12 rounded-full border-2 border-[#0071e3] bg-[#0071e3]/20 animate-mobile-cursor-ripple" />
              {/* Apple iPadOS-style circle cursor with "Tap" centered */}
              <span className="relative flex items-center justify-center h-11 w-11 rounded-full bg-black/60 backdrop-blur-md border border-white/60 text-[11px] font-medium tracking-tight text-white shadow-[0_4px_14px_rgba(0,0,0,0.28)]">
                Tap
              </span>
            </div>
          </div>
        )}
      </section>

      {/* Blurred Backdrop & Slide-Up Sheet (mounted only while open/closing so iOS 26 Safari never samples dark edge overlays) */}
      {isRendered && (
        <>
          <div
            data-nav-ignore="true"
            onClick={closeSheet}
            aria-hidden="true"
            className={`fixed inset-0 z-40 transition-opacity duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
            }`}
          >
            <div className="pointer-events-none absolute inset-0 bg-black/45 backdrop-blur-xl" />
          </div>

          {/* Slide-Up Pop-Up Sheet (10px below 56px top bar -> top-[66px]) */}
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Full Technical Stack"
            className={`fixed inset-x-0 bottom-0 top-[66px] z-40 mx-auto max-w-5xl px-0 sm:px-4 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              isOpen ? "translate-y-0 pointer-events-auto" : "translate-y-full pointer-events-none"
            }`}
          >
            <div className="h-full w-full rounded-t-[28px] bg-white text-[#1d1d1f] shadow-[0_-20px_60px_rgba(0,0,0,0.35)] border border-black/[0.08] flex flex-col overflow-hidden">
              {/* Sheet Header */}
              <div className="shrink-0 px-6 sm:px-10 pt-4 pb-5 border-b border-black/[0.08] bg-white/90 backdrop-blur-md">
                {/* Subtle Apple-style drag indicator */}
                <div className="w-10 h-1 rounded-full bg-black/15 mx-auto mb-4" />

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#1d1d1f]">
                      Full Technical Stack
                    </h2>
                    <p className="text-sm text-[#6e6e73] mt-1">
                      Languages, frameworks, ML internals, and bare-metal infrastructure I build with.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={closeSheet}
                    aria-label="Close tech stack modal"
                    className="shrink-0 w-9 h-9 rounded-full bg-[#f5f5f7] hover:bg-[#e8e8ed] text-[#1d1d1f] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Scrollable Categorized Stack Grid */}
              <div className="flex-1 overflow-y-auto overscroll-contain px-6 sm:px-10 pt-7 sm:pt-8 pb-[calc(1.75rem+env(safe-area-inset-bottom))] sm:pb-[calc(2rem+env(safe-area-inset-bottom))]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  {STACK_CATEGORIES.map((category) => (
                    <div
                      key={category.title}
                      className="rounded-2xl bg-[#f5f5f7] border border-black/[0.05] p-5 sm:p-6"
                    >
                      <h3 className="text-base sm:text-lg font-semibold tracking-[-0.015em] text-[#1d1d1f]">
                        {category.title}
                      </h3>
                      <p className="text-xs text-[#6e6e73] mt-0.5 mb-4">
                        {category.subtitle}
                      </p>

                      <div className="flex flex-wrap gap-2">
                        {category.items.map((item) => (
                          <div
                            key={item.name}
                            className="inline-flex flex-col px-3 py-1.5 rounded-xl bg-white border border-black/[0.06] shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
                          >
                            <span className="text-[13px] font-medium text-[#1d1d1f] leading-snug">
                              {item.name}
                            </span>
                            {item.detail && (
                              <span className="text-[11px] text-[#6e6e73] leading-tight mt-0.5">
                                {item.detail}
                              </span>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
