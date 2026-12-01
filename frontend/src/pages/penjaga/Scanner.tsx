import ScannerContent from '../../components/penjaga/ScannerContent'

interface ScannerProps {
  embedded?: boolean
}

export default function Scanner({ embedded = false }: ScannerProps) {
  return <ScannerContent embedded={embedded} />
}
