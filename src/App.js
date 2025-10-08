import React, { useState } from 'react';
import { ShoppingCart, Plus, Minus, Trash2, Phone, Search, X } from 'lucide-react';

export default function RotiseriaApp() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [isClosing, setIsClosing] = useState(false);
  const [showFloatingCart, setShowFloatingCart] = useState(false);

  const handleCloseCart = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowCart(false);
      setIsClosing(false);
    }, 300); // Debe coincidir con la duración de la transición
  };

  // Detectar scroll para mostrar/ocultar el carrito flotante
  React.useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setShowFloatingCart(true);
      } else {
        setShowFloatingCart(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Agregar estilos de animación al documento
  React.useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes slideInUp {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // Prevenir zoom en móviles
  React.useEffect(() => {
    const viewport = document.querySelector('meta[name="viewport"]');
    if (viewport) {
      viewport.setAttribute('content', 'width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no');
    }
  }, []);

  // Bloquear scroll cuando el carrito está abierto
  React.useEffect(() => {
    if (showCart || isClosing) {
      document.body.style.overflow = 'hidden';
      document.body.style.position = 'fixed';
      document.body.style.width = '100%';
      document.body.style.height = '100%';
    } else {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    }
    
    return () => {
      document.body.style.overflow = '';
      document.body.style.position = '';
      document.body.style.width = '';
      document.body.style.height = '';
    };
  }, [showCart, isClosing]);

  // Productos de la rotisería
  const productos = [
    { id: 1, nombre: 'Pollo Entero', precio: 8500, categoria: 'Pollos', imagen: 'https://images.unsplash.com/photo-1598103442097-8b74394b95c6?w=400&h=300&fit=crop' },
    { id: 2, nombre: 'Medio Pollo', precio: 4500, categoria: 'Pollos', imagen: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop' },
    { id: 3, nombre: 'Cuarto de Pollo', precio: 2500, categoria: 'Pollos', imagen: 'https://images.unsplash.com/photo-1592686092916-672fa9e86866?w=400&h=300&fit=crop' },
    { id: 4, nombre: 'Empanadas de Carne (docena)', precio: 6000, categoria: 'Empanadas', imagen: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400&h=300&fit=crop' },
    { id: 5, nombre: 'Empanadas de Pollo (docena)', precio: 6000, categoria: 'Empanadas', imagen: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&h=300&fit=crop' },
    { id: 6, nombre: 'Empanadas de Jamón y Queso (docena)', precio: 6500, categoria: 'Empanadas', imagen: 'https://images.unsplash.com/photo-1679310249395-ae267ae0d273?q=80&w=2670&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D' },
    { id: 7, nombre: 'Papas Fritas Porción', precio: 2000, categoria: 'Guarniciones', imagen: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&h=300&fit=crop' },
    { id: 8, nombre: 'Ensalada Rusa', precio: 2500, categoria: 'Guarniciones', imagen: 'https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?w=400&h=300&fit=crop' },
    { id: 9, nombre: 'Matambre a la Pizza', precio: 9500, categoria: 'Especialidades', imagen: 'https://images.unsplash.com/photo-1588168333986-5078d3ae3976?w=400&h=300&fit=crop' },
    { id: 10, nombre: 'Milanesas (6 unidades)', precio: 7000, categoria: 'Especialidades', imagen: 'https://images.unsplash.com/photo-1632778149955-e80f8ceca2e8?w=400&h=300&fit=crop' },
  ];

  const agregarAlCarrito = (producto) => {
    const existe = cart.find(item => item.id === producto.id);
    if (existe) {
      setCart(cart.map(item =>
        item.id === producto.id
          ? { ...item, cantidad: item.cantidad + 1 }
          : item
      ));
    } else {
      setCart([...cart, { ...producto, cantidad: 1 }]);
    }
  };

  const aumentarCantidad = (id) => {
    setCart(cart.map(item =>
      item.id === id ? { ...item, cantidad: item.cantidad + 1 } : item
    ));
  };

  const disminuirCantidad = (id) => {
    const item = cart.find(item => item.id === id);
    if (item.cantidad === 1) {
      eliminarDelCarrito(id);
    } else {
      setCart(cart.map(item =>
        item.id === id ? { ...item, cantidad: item.cantidad - 1 } : item
      ));
    }
  };

  const eliminarDelCarrito = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const calcularTotal = () => {
    return cart.reduce((total, item) => total + (item.precio * item.cantidad), 0);
  };

  const enviarPorWhatsApp = () => {
    if (cart.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    let mensaje = '*PEDIDO DE ROTISERÍA*%0A%0A';
    
    cart.forEach(item => {
      mensaje += `• ${item.nombre}%0A`;
      mensaje += `  Cantidad: ${item.cantidad}%0A`;
      mensaje += `  Subtotal: $${(item.precio * item.cantidad).toLocaleString('es-AR')}%0A%0A`;
    });

    mensaje += `*TOTAL: $${calcularTotal().toLocaleString('es-AR')}*`;

    // Reemplaza este número con el número de WhatsApp de la rotisería (con código de país)
    const numeroWhatsApp = '5493454019821';
    const url = `https://wa.me/${numeroWhatsApp}?text=${mensaje}`;
    
    window.open(url, '_blank');
  };

  const categorias = [...new Set(productos.map(p => p.categoria))];

  // Filtrar productos según búsqueda
  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    producto.categoria.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: 'linear-gradient(to bottom right, #fff7ed, #fef2f2)',
      width: '100%',
      overflowX: 'hidden',
      margin: 0,
      padding: 0
    }}>
      {/* Header */}
      <header style={{ 
        background: 'linear-gradient(to right, #ea580c, #dc2626)', 
        color: 'white',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
        position: 'sticky',
        top: 0,
        zIndex: 50
      }}>
        <div style={{ 
          maxWidth: '1280px', 
          margin: '0 auto', 
          padding: '1rem', 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          <div>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold' }}>La Rotisería</h1>
            <p style={{ color: '#fed7aa', fontSize: '0.875rem' }}>Comida casera al instante</p>
          </div>
          <button
            onClick={() => setShowCart(!showCart)}
            style={{
              position: 'relative',
              background: 'white',
              color: '#ea580c',
              padding: '0.75rem',
              borderRadius: '9999px',
              boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
              border: 'none',
              cursor: 'pointer',
              transition: 'transform 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            <ShoppingCart size={24} />
            {cart.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-0.5rem',
                right: '-0.5rem',
                background: '#ef4444',
                color: 'white',
                fontSize: '0.75rem',
                borderRadius: '9999px',
                width: '1.5rem',
                height: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 'bold',
                border: '2px solid white'
              }}>
                {cart.reduce((sum, item) => sum + item.cantidad, 0)}
              </span>
            )}
          </button>
        </div>
      </header>

      <div style={{ 
        maxWidth: '1280px', 
        margin: '0 auto', 
        padding: '2rem 1rem',
        width: '100%',
        boxSizing: 'border-box'
      }}>
        {/* Buscador */}
        <div style={{ 
          maxWidth: '42rem', 
          margin: '0 auto 2rem',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          <div style={{ position: 'relative' }}>
            <Search 
              style={{ 
                position: 'absolute', 
                left: '1rem', 
                top: '50%', 
                transform: 'translateY(-50%)',
                color: '#9ca3af' 
              }} 
              size={20} 
            />
            <input
              type="text"
              placeholder="Buscar productos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                paddingLeft: '3rem',
                paddingRight: '1rem',
                paddingTop: '0.75rem',
                paddingBottom: '0.75rem',
                border: '2px solid #fed7aa',
                borderRadius: '0.5rem',
                fontSize: '1.125rem',
                outline: 'none'
              }}
              onFocus={(e) => e.target.style.borderColor = '#f97316'}
              onBlur={(e) => e.target.style.borderColor = '#fed7aa'}
            />
          </div>
          {searchTerm && (
            <p style={{ color: '#4b5563', marginTop: '0.5rem', fontSize: '0.875rem' }}>
              {productosFiltrados.length} resultado{productosFiltrados.length !== 1 ? 's' : ''} encontrado{productosFiltrados.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Productos */}
        <div style={{ 
          maxWidth: '1536px', 
          margin: '0 auto',
          width: '100%',
          boxSizing: 'border-box'
        }}>
          {searchTerm ? (
            // Mostrar resultados de búsqueda
            productosFiltrados.length > 0 ? (
              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                gap: '1rem' 
              }}>
                {productosFiltrados.map(producto => (
                  <ProductoCard key={producto.id} producto={producto} onAgregar={agregarAlCarrito} />
                ))}
              </div>
            ) : (
              <p style={{ textAlign: 'center', color: '#6b7280', padding: '3rem 0' }}>
                No se encontraron productos
              </p>
            )
          ) : (
            // Mostrar productos por categorías
            categorias.map(categoria => (
              <div key={categoria} style={{ marginBottom: '2rem' }}>
                <h2 style={{ 
                  fontSize: '1.5rem', 
                  fontWeight: 'bold', 
                  color: '#9a3412',
                  marginBottom: '1rem',
                  borderBottom: '2px solid #fdba74',
                  paddingBottom: '0.5rem'
                }}>
                  {categoria}
                </h2>
                <div style={{ 
                  display: 'grid', 
                  gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
                  gap: '1rem' 
                }}>
                  {productos.filter(p => p.categoria === categoria).map(producto => (
                    <ProductoCard key={producto.id} producto={producto} onAgregar={agregarAlCarrito} />
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Botón flotante del carrito */}
      {showFloatingCart && !showCart && !isClosing && (
        <button
          onClick={() => setShowCart(true)}
          style={{
            position: 'fixed',
            top: '1rem',
            right: '1rem',
            width: '3.5rem',
            height: '3.5rem',
            background: 'linear-gradient(135deg, #ea580c, #dc2626)',
            color: 'white',
            border: 'none',
            borderRadius: '50%',
            boxShadow: '0 10px 25px rgba(234, 88, 12, 0.4)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 30,
            transition: 'all 0.3s ease-in-out',
            animation: 'slideInUp 0.3s ease-out'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.transform = 'scale(1.1)';
            e.currentTarget.style.boxShadow = '0 15px 30px rgba(234, 88, 12, 0.5)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(234, 88, 12, 0.4)';
          }}
        >
          <ShoppingCart size={24} strokeWidth={2.5} />
          {cart.length > 0 && (
            <span style={{
              position: 'absolute',
              top: '-8px',
              right: '-8px',
              background: '#fbbf24',
              color: '#78350f',
              fontSize: '0.75rem',
              borderRadius: '50%',
              width: '1.5rem',
              height: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold',
              border: '2px solid white',
              boxShadow: '0 2px 8px rgba(0, 0, 0, 0.15)'
            }}>
              {cart.reduce((sum, item) => sum + item.cantidad, 0)}
            </span>
          )}
        </button>
      )}

      {/* Overlay del carrito */}
      {(showCart || isClosing) && (
        <div 
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 40,
            opacity: (showCart && !isClosing) ? 1 : 0,
            transition: 'opacity 0.3s ease-in-out'
          }}
          onClick={handleCloseCart}
        />
      )}

      {/* Carrito Slide */}
      <div style={{
        position: 'fixed',
        top: 0,
        right: 0,
        bottom: 0,
        height: '100dvh',
        width: (showCart || isClosing) ? '100%' : '0',
        maxWidth: (showCart || isClosing) ? '24rem' : '0',
        background: 'white',
        boxShadow: '-10px 0 25px -5px rgba(0, 0, 0, 0.1)',
        zIndex: 50,
        transform: (showCart && !isClosing) ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s ease-in-out',
        display: 'flex',
        flexDirection: 'column',
        overflowX: 'hidden',
        overflowY: 'hidden',
        paddingBottom: 'env(safe-area-inset-bottom)',
        visibility: (showCart || isClosing) ? 'visible' : 'hidden'
      }}>
        {/* Header del carrito */}
        <div style={{ 
          background: 'linear-gradient(to right, #ea580c, #dc2626)',
          color: 'white',
          padding: '1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '0.5rem', margin: 0 }}>
            <ShoppingCart />
            Tu Pedido
          </h2>
          <button
            onClick={handleCloseCart}
            style={{
              color: 'white',
              background: 'transparent',
              border: 'none',
              padding: '0.5rem',
              borderRadius: '9999px',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.2)'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            <X size={24} />
          </button>
        </div>

        {/* Contenido del carrito */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '1rem' }}>
          {cart.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#6b7280', padding: '2rem 0' }}>
              El carrito está vacío
            </p>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {cart.map(item => (
                <CartItem 
                  key={item.id} 
                  item={item}
                  onAumentar={aumentarCantidad}
                  onDisminuir={disminuirCantidad}
                  onEliminar={eliminarDelCarrito}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer con total y botón */}
        {cart.length > 0 && (
          <div style={{ 
            borderTop: '2px solid #e5e7eb', 
            padding: '1rem', 
            paddingBottom: 'calc(1rem + env(safe-area-inset-bottom, 0px))',
            background: '#f9fafb' 
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              fontSize: '1.25rem',
              fontWeight: 'bold',
              marginBottom: '1rem'
            }}>
              <span>Total:</span>
              <span style={{ color: '#ea580c' }}>
                ${calcularTotal().toLocaleString('es-AR')}
              </span>
            </div>
            <button
              onClick={enviarPorWhatsApp}
              style={{
                width: '100%',
                background: '#22c55e',
                color: 'white',
                fontWeight: 'bold',
                padding: '0.75rem 1.5rem',
                borderRadius: '0.5rem',
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.5rem',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
                transition: 'background 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.background = '#16a34a'}
              onMouseOut={(e) => e.currentTarget.style.background = '#22c55e'}
            >
              <Phone size={20} />
              Hacer Pedido por WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Componente para tarjeta de producto
function ProductoCard({ producto, onAgregar }) {
  return (
    <div style={{
      background: 'white',
      borderRadius: '0.5rem',
      boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
      padding: '1rem',
      transition: 'box-shadow 0.2s',
      cursor: 'pointer'
    }}
    onMouseOver={(e) => e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)'}
    onMouseOut={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
    >
      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <img 
          src={producto.imagen} 
          alt={producto.nombre}
          style={{
            width: '5rem',
            height: '5rem',
            objectFit: 'cover',
            borderRadius: '0.5rem',
            flexShrink: 0
          }}
        />
        <div style={{ flex: 1, minWidth: 0 }}>
          <h3 style={{ 
            fontWeight: 'bold', 
            fontSize: '1rem',
            color: '#1f2937',
            marginBottom: '0.25rem',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical'
          }}>
            {producto.nombre}
          </h3>
        </div>
      </div>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        marginTop: '0.75rem'
      }}>
        <span style={{ fontSize: '1.25rem', fontWeight: 'bold', color: '#ea580c' }}>
          ${producto.precio.toLocaleString('es-AR')}
        </span>
        <button
          onClick={() => onAgregar(producto)}
          style={{
            background: '#f97316',
            color: 'white',
            padding: '0.5rem 0.75rem',
            borderRadius: '0.5rem',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.25rem',
            fontSize: '0.875rem',
            transition: 'background 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.background = '#ea580c'}
          onMouseOut={(e) => e.currentTarget.style.background = '#f97316'}
        >
          <Plus size={16} />
          Agregar
        </button>
      </div>
    </div>
  );
}

// Componente para item del carrito
function CartItem({ item, onAumentar, onDisminuir, onEliminar }) {
  return (
    <div style={{ borderBottom: '1px solid #e5e7eb', paddingBottom: '1rem' }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'flex-start',
        marginBottom: '0.5rem'
      }}>
        <h3 style={{ fontWeight: '600', color: '#1f2937', flex: 1, margin: 0 }}>
          {item.nombre}
        </h3>
        <button
          onClick={() => onEliminar(item.id)}
          style={{
            color: '#ef4444',
            background: 'transparent',
            border: 'none',
            cursor: 'pointer',
            padding: '0.25rem',
            transition: 'color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.color = '#b91c1c'}
          onMouseOut={(e) => e.currentTarget.style.color = '#ef4444'}
        >
          <Trash2 size={18} />
        </button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <button
            onClick={() => onDisminuir(item.id)}
            style={{
              background: '#e5e7eb',
              border: 'none',
              padding: '0.25rem',
              borderRadius: '0.25rem',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#d1d5db'}
            onMouseOut={(e) => e.currentTarget.style.background = '#e5e7eb'}
          >
            <Minus size={16} />
          </button>
          <span style={{ fontWeight: 'bold', width: '2rem', textAlign: 'center' }}>
            {item.cantidad}
          </span>
          <button
            onClick={() => onAumentar(item.id)}
            style={{
              background: '#e5e7eb',
              border: 'none',
              padding: '0.25rem',
              borderRadius: '0.25rem',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#d1d5db'}
            onMouseOut={(e) => e.currentTarget.style.background = '#e5e7eb'}
          >
            <Plus size={16} />
          </button>
        </div>
        <span style={{ fontWeight: 'bold', color: '#ea580c' }}>
          ${(item.precio * item.cantidad).toLocaleString('es-AR')}
        </span>
      </div>
    </div>
  );
}