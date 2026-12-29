import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { ArrowRight, Check, FileText, Mail, MessageCircle, Plus, X } from 'lucide-react';
import { allProducts, type Product } from '@/data/catalog';
import { CONTACT, QUOTE_INCLUDES, RFQ_AREAS } from '@/data/content';
import type { QuoteRequest } from '@/lib/quote-context';

interface QuoteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  request?: QuoteRequest;
}

interface QuoteItem {
  productId: string;
  qty: Record<string, number>;
}

function sizesForProduct(product: Product) {
  if (product.sizes.length) return product.sizes;
  if (product.id === 'zap_s16') return Array.from({ length: 14 }, (_, i) => String(34 + i));
  if (product.id === 'zap_ax2') return Array.from({ length: 13 }, (_, i) => String(34 + i));
  return [];
}

function itemUnits(item: QuoteItem) {
  return Object.values(item.qty).reduce((sum, n) => sum + (Number.isFinite(n) ? n : 0), 0);
}

function totalUnits(items: QuoteItem[]) {
  return items.reduce((sum, item) => sum + itemUnits(item), 0);
}

export function QuoteDialog({ open, onOpenChange, request }: QuoteDialogProps) {
  const [empresa, setEmpresa] = useState('');
  const [contacto, setContacto] = useState('');
  const [area, setArea] = useState('');
  const [fecha, setFecha] = useState('');
  const [observaciones, setObservaciones] = useState('');
  const [errors, setErrors] = useState<{ empresa?: string; contacto?: string }>({});
  const [items, setItems] = useState<QuoteItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState(allProducts[0]?.id ?? '');
  const [toast, setToast] = useState<string | null>(null);
  const empresaRef = useRef<HTMLInputElement>(null);
  const contactoRef = useRef<HTMLInputElement>(null);
  const returnFocusRef = useRef<HTMLElement | null>(null);
  const toastTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    returnFocusRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    return () => {
      const target = returnFocusRef.current;
      if (target && document.contains(target)) {
        window.setTimeout(() => target.focus(), 0);
      }
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    setEmpresa('');
    setContacto('');
    setArea(request?.area ?? '');
    setFecha('');
    setObservaciones(request?.note ?? '');
    setErrors({});
    setItems(request?.productId ? [{ productId: request.productId, qty: {} }] : []);
    const fallback = allProducts.find((p) => p.id !== request?.productId)?.id ?? allProducts[0]?.id ?? '';
    setSelectedProduct(fallback);
    setToast(null);
  }, [open, request]);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, [open]);

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  const productMap = useMemo(() => new Map(allProducts.map((p) => [p.id, p])), []);
  const total = totalUnits(items);
  const itemCountLabel = `${items.length} ${items.length === 1 ? 'producto agregado' : 'productos agregados'}`;

  const showToast = (message: string) => {
    setToast(message);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2800);
  };

  const addProduct = () => {
    if (!selectedProduct || items.some((item) => item.productId === selectedProduct)) return;
    setItems((prev) => [...prev, { productId: selectedProduct, qty: {} }]);
    const next = allProducts.find((p) => p.id !== selectedProduct && !items.some((i) => i.productId === p.id));
    if (next) setSelectedProduct(next.id);
  };

  const removeItem = (productId: string) => {
    setItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const setQty = (productId: string, size: string, raw: string) => {
    const parsed = Math.max(0, Math.min(9999, Number.parseInt(raw || '0', 10) || 0));
    setItems((prev) =>
      prev.map((item) => {
        if (item.productId !== productId) return item;
        const qty = { ...item.qty };
        if (parsed === 0) delete qty[size];
        else qty[size] = parsed;
        return { ...item, qty };
      }),
    );
  };

  const clearProducts = () => setItems([]);

  const buildMessage = () => {
    const lines: string[] = [
      'Hola, quiero cotizar un kit corporativo para mi empresa.',
      '',
      `Empresa: ${empresa.trim()}`,
      `Contacto (nombre, email o teléfono): ${contacto.trim()}`,
      `Área: ${area || 'Por definir'}`,
      `Fecha requerida: ${fecha.trim() || 'Por definir'}`,
      `Observaciones: ${observaciones.trim() || 'Sin observaciones'}`,
      '',
      'Productos:',
    ];
    if (!items.length) {
      lines.push('- Por definir');
    }
    for (const item of items) {
      const product = productMap.get(item.productId);
      if (!product) continue;
      lines.push(`- ${product.title} (${product.code})`);
      const sizes = sizesForProduct(product);
      const filled = sizes.filter((size) => (item.qty[size] ?? 0) > 0).map((size) => `${size}: ${item.qty[size]}`);
      lines.push(filled.length ? `  Tallas: ${filled.join(', ')}` : '  Cantidades por confirmar');
    }
    if (items.length) {
      lines.push('', `Total unidades: ${total}`);
    }
    return lines.join('\n');
  };

  const validate = () => {
    const next: { empresa?: string; contacto?: string } = {};
    if (!empresa.trim()) next.empresa = 'Ingresa el nombre de la empresa.';
    if (!contacto.trim()) next.contacto = 'Ingresa un nombre, email o teléfono.';
    setErrors(next);
    if (next.empresa) {
      empresaRef.current?.focus();
      return false;
    }
    if (next.contacto) {
      contactoRef.current?.focus();
      return false;
    }
    return true;
  };

  const sendWhatsApp = () => {
    if (!validate()) return;
    const url = `https://wa.me/${CONTACT.phoneRaw}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const sendEmail = () => {
    if (!validate()) return;
    const subject = encodeURIComponent('Cotización de kit corporativo — Confecciones del Rey');
    const body = encodeURIComponent(buildMessage());
    window.location.href = `mailto:${CONTACT.email}?subject=${subject}&body=${body}`;
  };

  const copySummary = async () => {
    const text = buildMessage();
    try {
      await navigator.clipboard.writeText(text);
      showToast('Cotización copiada al portapapeles');
    } catch {
      showToast('No se pudo copiar. Selecciona el mensaje manualmente.');
    }
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    sendWhatsApp();
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay
          className="ui-overlay"
          style={{ backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)' }}
        />
        <Dialog.Content
          className="ui-dialog-content"
          data-lenis-prevent
          aria-describedby="rfq-description"
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            empresaRef.current?.focus();
          }}
        >
          <div className="rfq-modal" role="document">
            <div className="rfq-head">
              <div>
                <Dialog.Title asChild>
                  <h2>Armar cotización paso a paso</h2>
                </Dialog.Title>
                <Dialog.Description asChild>
                  <p className="rfq-sub" id="rfq-description">
                    Completa tus datos y elige productos con cantidad por talla. Armamos un solo mensaje para enviar por
                    WhatsApp o correo, o copiar.
                  </p>
                </Dialog.Description>
                <p className="rfq-required-note">
                  Los campos marcados con <span className="req">*</span> son obligatorios.
                </p>
              </div>
              <Dialog.Close asChild>
                <button className="rfq-close" type="button" aria-label="Cerrar cotización">
                  <X size={16} aria-hidden="true" />
                </button>
              </Dialog.Close>
            </div>

            <form className="rfq-body" onSubmit={handleSubmit} noValidate>
              <div className="rfq-left">
                <div className="field-row">
                  <div className="field">
                    <label htmlFor="rfq-empresa">
                      Empresa <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={empresaRef}
                      id="rfq-empresa"
                      name="empresa"
                      required
                      aria-required="true"
                      autoComplete="organization"
                      placeholder="Nombre de la empresa"
                      value={empresa}
                      onChange={(event) => {
                        setEmpresa(event.target.value);
                        if (errors.empresa) setErrors((prev) => ({ ...prev, empresa: undefined }));
                      }}
                      aria-invalid={Boolean(errors.empresa)}
                      aria-describedby={errors.empresa ? 'rfq-empresa-error' : undefined}
                    />
                    {errors.empresa && (
                      <span className="field-error" id="rfq-empresa-error" role="alert">
                        {errors.empresa}
                      </span>
                    )}
                  </div>
                  <div className="field">
                    <label htmlFor="rfq-contacto">
                      Contacto <span className="req" aria-hidden="true">*</span>
                    </label>
                    <input
                      ref={contactoRef}
                      id="rfq-contacto"
                      name="contacto"
                      required
                      aria-required="true"
                      autoComplete="name"
                      placeholder="Nombre, email o teléfono"
                      value={contacto}
                      onChange={(event) => {
                        setContacto(event.target.value);
                        if (errors.contacto) setErrors((prev) => ({ ...prev, contacto: undefined }));
                      }}
                      aria-invalid={Boolean(errors.contacto)}
                      aria-describedby={errors.contacto ? 'rfq-contacto-error' : undefined}
                    />
                    {errors.contacto && (
                      <span className="field-error" id="rfq-contacto-error" role="alert">
                        {errors.contacto}
                      </span>
                    )}
                  </div>
                </div>

                <div className="field-row">
                  <div className="field">
                    <label htmlFor="rfq-area">Área</label>
                    <select id="rfq-area" name="area" value={area} onChange={(event) => setArea(event.target.value)}>
                      <option value="">Selecciona un área</option>
                      {RFQ_AREAS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="field">
                    <label htmlFor="rfq-fecha">Fecha requerida</label>
                    <input
                      id="rfq-fecha"
                      name="fecha"
                      type="date"
                      value={fecha}
                      onChange={(event) => setFecha(event.target.value)}
                    />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="rfq-observaciones">Observaciones</label>
                  <textarea
                    id="rfq-observaciones"
                    name="observaciones"
                    placeholder="Turno, comuna de entrega, detalles del bordado…"
                    value={observaciones}
                    onChange={(event) => setObservaciones(event.target.value)}
                  />
                </div>

                <hr className="rfq-divider" />

                <div className="rfq-products-head">
                  <h3>Productos y cantidades por talla</h3>
                  <span className="rfq-products-count">{itemCountLabel}</span>
                </div>

                <div className="rfq-add-row">
                  <label htmlFor="rfq-product-select" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
                    Producto
                  </label>
                  <select
                    id="rfq-product-select"
                    value={selectedProduct}
                    onChange={(event) => setSelectedProduct(event.target.value)}
                  >
                    {allProducts.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.title} · {product.code}
                      </option>
                    ))}
                  </select>
                  <button className="btn btn-navy btn-sm" type="button" onClick={addProduct}>
                    <Plus size={14} aria-hidden="true" /> Agregar
                  </button>
                </div>

                {items.length === 0 ? (
                  <div className="rfq-empty">
                    Aún no agregaste productos. Elige uno arriba o abre la cotización desde una ficha del catálogo.
                  </div>
                ) : (
                  items.map((item) => {
                    const product = productMap.get(item.productId);
                    if (!product) return null;
                    const sizes = sizesForProduct(product);
                    const isShoes = product.id.startsWith('zap_');
                    const units = itemUnits(item);
                    return (
                      <div className="rfq-item" key={product.id}>
                        <div className="rfq-item-head">
                          <div>
                            <p className="rfq-item-name">{product.title}</p>
                            <p className="rfq-item-code">{product.code}</p>
                          </div>
                          <button className="rfq-remove" type="button" onClick={() => removeItem(product.id)}>
                            Quitar
                          </button>
                        </div>
                        <div className="rfq-size-head">
                          <span>{isShoes ? 'Tallas (EU)' : 'Tallas por cantidad'}</span>
                          <span>{units > 0 ? `${units} unidades` : 'Sin cantidades'}</span>
                        </div>
                        <div className={`rfq-sizes${isShoes ? ' is-shoes' : ''}`}>
                          {sizes.map((size) => (
                            <label className="rfq-size" key={size}>
                              <span>{size}</span>
                              <input
                                type="number"
                                inputMode="numeric"
                                min={0}
                                max={9999}
                                placeholder="0"
                                aria-label={`${product.title}, talla ${size}`}
                                value={item.qty[size] ?? ''}
                                onChange={(event) => setQty(product.id, size, event.target.value)}
                              />
                            </label>
                          ))}
                        </div>
                      </div>
                    );
                  })
                )}

                <div className="rfq-links">
                  {items.length > 0 && (
                    <button className="text-link" type="button" onClick={clearProducts}>
                      Vaciar lista de productos
                    </button>
                  )}
                  <span className="rfq-helper">Las tallas en 0 no se incluyen en el mensaje.</span>
                </div>
              </div>

              <aside className="rfq-summary" aria-label="Resumen de la cotización">
                <div className="rfq-summary-head">
                  <h3>Tu cotización</h3>
                  <FileText size={18} color="var(--gold-bright)" aria-hidden="true" />
                </div>
                <p className="rfq-summary-meta">
                  {items.length} {items.length === 1 ? 'producto' : 'productos'} · {total} unidades
                </p>
                <hr className="rfq-summary-divider" />

                {items.length === 0 ? (
                  <p className="rfq-summary-note">Agrega productos y cantidades para armar tu mensaje.</p>
                ) : (
                  items.map((item) => {
                    const product = productMap.get(item.productId);
                    if (!product) return null;
                    const sizes = sizesForProduct(product);
                    const filled = sizes.filter((size) => (item.qty[size] ?? 0) > 0);
                    const units = itemUnits(item);
                    return (
                      <div key={product.id} style={{ display: 'grid', gap: 4 }}>
                        <div className="rfq-summary-item">
                          <strong>{product.title}</strong>
                          <span>{units} u</span>
                        </div>
                        {filled.length > 0 && (
                          <p className="rfq-summary-sizes">
                            Tallas: {filled.map((size) => `${size} ${item.qty[size]}`).join(' · ')}
                          </p>
                        )}
                      </div>
                    );
                  })
                )}

                <hr className="rfq-summary-divider" />
                <div className="rfq-summary-actions">
                  <button className="btn btn-gold btn-sm btn-block" type="button" onClick={sendWhatsApp}>
                    <MessageCircle size={15} aria-hidden="true" /> Enviar por WhatsApp
                  </button>
                  <button className="btn btn-outline-light btn-sm btn-block" type="button" onClick={sendEmail}>
                    <Mail size={15} aria-hidden="true" /> Enviar por correo
                  </button>
                  <button className="rfq-copy-link" type="button" onClick={copySummary}>
                    Copiar resumen
                  </button>
                </div>
                <p className="rfq-summary-note">
                  La propuesta se envía sin precios; los valores se confirman en la cotización. Tu propuesta incluye:{' '}
                  {QUOTE_INCLUDES.join(' ')}
                </p>
              </aside>
            </form>

            <div className="rfq-foot">
              <span>Los datos se usan solo para esta cotización.</span>
              <span className="rfq-status" aria-live="polite">
                {toast ?? `${items.length} ${items.length === 1 ? 'producto' : 'productos'} · ${total} ${total === 1 ? 'unidad' : 'unidades'}`}
              </span>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <Check aria-hidden="true" /> {toast}
        </div>
      )}
    </Dialog.Root>
  );
}
