import { Icon } from "@caeher/ui"

export default function IconSizes() {
  return (
    <div className="flex items-center gap-6">
      <Icon name="bell" size={16} />
      <Icon name="bell" size={20} />
      <Icon name="bell" size={28} stroke={1.3} />
      <Icon name="check" size={24} stroke={2.2} className="text-success" />
      <Icon name="alert" size={24} className="text-warning" aria-label="Atención" />
    </div>
  )
}
